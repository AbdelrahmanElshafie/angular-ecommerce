# Firebase Configuration Guide for Araak E-commerce

This guide provides step-by-step instructions for setting up Firebase for the Araak e-commerce application.

## Table of Contents

1. [Project Initialization](#project-initialization)
2. [Firestore Database Setup](#firestore-database-setup)
3. [Authentication Configuration](#authentication-configuration)
4. [Cloud Storage Setup](#cloud-storage-setup)
5. [Security Rules](#security-rules)
6. [Firestore Indexes](#firestore-indexes)
7. [Cloud Functions](#cloud-functions)
8. [Search Integration](#search-integration)
9. [Payment Integration](#payment-integration)
10. [Deployment](#deployment)

---

## 1. Project Initialization

### Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name: `araak-ecommerce` (or your preferred name)
4. Enable Google Analytics (recommended)
5. Create project

### Add Web App

1. In project overview, click the web icon `</>`
2. Register app with nickname: `Araak Web App`
3. Enable Firebase Hosting (optional)
4. Copy Firebase configuration

### Install Firebase CLI

```bash
npm install -g firebase-tools
firebase login
firebase init
```

Select:
- Firestore
- Functions
- Storage
- Hosting (optional)
- Emulators (recommended for development)

### Install Dependencies

```bash
npm install @angular/fire firebase
npm install --save-dev @firebase/rules-unit-testing
```

---

## 2. Firestore Database Setup

### Create Database

1. In Firebase Console, go to **Firestore Database**
2. Click **Create database**
3. Choose location (closest to your users)
4. Start in **Production mode** (we'll add rules next)

### Collection Structure

Create the following collections (they'll be created automatically when you add data):

```
/users/{userId}
/vendors/{vendorId}
/products/{productId}
/categories/{categoryId}
/carts/{cartId}
/orders/{orderId}
/reviews/{reviewId}
/shippingMethods/{methodId}
/paymentMethods/{methodId}
/promoCodes/{code}
/searchQueries/{queryId}
/popularSearches/{query}
/userSearchHistory/{userId}/searches/{searchId}
/vendorNotifications/{notificationId}
```

### Sample Data Structure

```javascript
// Product Document Example
{
  id: "prod_001",
  slug: "handmade-ceramic-vase",
  name: {
    en: "Handmade Ceramic Vase",
    ar: "مزهرية خزفية مصنوعة يدوياً"
  },
  description: {
    en: "Beautiful handcrafted ceramic vase...",
    ar: "مزهرية خزفية جميلة مصنوعة يدوياً..."
  },
  images: [
    {
      url: "https://storage.googleapis.com/...",
      alt: { en: "Ceramic vase", ar: "مزهرية خزفية" },
      isPrimary: true
    }
  ],
  price: {
    amount: 89.99,
    currency: "USD",
    compareAtPrice: 120.00
  },
  categoryId: "cat_home_decor",
  vendorId: "vendor_artisan_crafts",
  inventory: {
    quantity: 15,
    isInStock: true,
    lowStockThreshold: 5,
    allowBackorder: false
  },
  tags: ["handmade", "ceramic", "vase", "home-decor"],
  isFeatured: true,
  isNew: false,
  rating: {
    average: 4.7,
    count: 23,
    distribution: { 1: 0, 2: 1, 3: 2, 4: 5, 5: 15 }
  },
  dates: {
    createdAt: Timestamp,
    updatedAt: Timestamp
  }
}
```

---

## 3. Authentication Configuration

### Enable Sign-In Methods

1. Go to **Authentication** > **Sign-in method**
2. Enable **Email/Password**
   - Enable email link sign-in (optional)
3. Enable **Google**
   - Configure OAuth consent screen
   - Add authorized domains
4. Enable **Facebook** (optional)
   - Create Facebook App
   - Add App ID and Secret

### Configure Authorized Domains

Add your domains:
- `localhost` (for development)
- `your-domain.com` (production)
- `your-domain.firebaseapp.com`

### Email Templates

Customize email templates:
1. Go to **Authentication** > **Templates**
2. Customize:
   - Email verification
   - Password reset
   - Email address change
   - SMS verification

---

## 4. Cloud Storage Setup

### Create Storage Bucket

1. Go to **Storage** in Firebase Console
2. Click **Get started**
3. Choose location (same as Firestore)

### Folder Structure

```
/products/{productId}/
  main.jpg
  gallery/
    1.jpg
    2.jpg
    3.jpg
  variants/
    {variantId}/
      main.jpg

/categories/{categoryId}/
  icon.jpg

/vendors/{vendorId}/
  logo.jpg
  cover.jpg
  documents/
    business-license.pdf

/reviews/{reviewId}/
  {timestamp}-1.jpg
  {timestamp}-2.jpg

/users/{userId}/
  avatar.jpg
```

### Upload Limits

Configure in Storage rules:
- Images: Max 5MB
- Documents: Max 10MB
- Videos: Max 50MB

---

## 5. Security Rules

### Firestore Security Rules

Create `firestore.rules`:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Helper functions
    function isAuthenticated() {
      return request.auth != null;
    }

    function isOwner(userId) {
      return isAuthenticated() && request.auth.uid == userId;
    }

    function isAdmin() {
      return isAuthenticated() && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }

    function isVendor() {
      return isAuthenticated() && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'vendor';
    }

    // Users Collection
    match /users/{userId} {
      allow read: if isOwner(userId) || isAdmin();
      allow create: if isAuthenticated();
      allow update: if isOwner(userId) &&
                       !request.resource.data.diff(resource.data).affectedKeys().hasAny(['role', 'stats']);
    }

    // Products Collection
    match /products/{productId} {
      allow read: if true; // Public read
      allow create, update, delete: if isAdmin() || isVendor();
    }

    // Categories Collection
    match /categories/{categoryId} {
      allow read: if true; // Public read
      allow write: if isAdmin();
    }

    // Vendors Collection
    match /vendors/{vendorId} {
      allow read: if true; // Public read
      allow create: if isAdmin();
      allow update: if isAdmin() ||
                       (isVendor() && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.vendorId == vendorId);
    }

    // Carts Collection
    match /carts/{cartId} {
      allow read, write: if isOwner(cartId) ||
                            (resource.data.userId == null && cartId == request.resource.data.id);
    }

    // Orders Collection
    match /orders/{orderId} {
      allow read: if isOwner(resource.data.userId) || isAdmin() || isVendor();
      allow create: if false; // Only via Cloud Functions
      allow update: if (isOwner(resource.data.userId) &&
                         resource.data.status in ['pending', 'confirmed'] &&
                         request.resource.data.status == 'cancelled') ||
                        isAdmin();
    }

    // Reviews Collection
    match /reviews/{reviewId} {
      allow read: if true; // Public read
      allow create: if isAuthenticated();
      allow update, delete: if isOwner(resource.data.userId) || isAdmin();
    }

    // Shipping Methods
    match /shippingMethods/{methodId} {
      allow read: if true;
      allow write: if isAdmin();
    }

    // Payment Methods
    match /paymentMethods/{methodId} {
      allow read: if true;
      allow write: if isAdmin();
    }

    // Promo Codes
    match /promoCodes/{code} {
      allow read: if true; // For validation
      allow write: if isAdmin();
    }

    // Search Queries (analytics)
    match /searchQueries/{queryId} {
      allow create: if true;
      allow read: if isAdmin();
    }

    // Popular Searches
    match /popularSearches/{query} {
      allow read: if true;
      allow write: if false; // Only via Cloud Functions
    }

    // User Search History
    match /userSearchHistory/{userId}/searches/{searchId} {
      allow read, write: if isOwner(userId);
    }

    // Vendor Notifications
    match /vendorNotifications/{notificationId} {
      allow read, update: if isVendor() &&
                             get(/databases/$(database)/documents/users/$(request.auth.uid)).data.vendorId == resource.data.vendorId;
      allow create, delete: if isAdmin();
    }
  }
}
```

Deploy rules:
```bash
firebase deploy --only firestore:rules
```

### Storage Security Rules

Create `storage.rules`:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {

    // Helper functions
    function isAuthenticated() {
      return request.auth != null;
    }

    function isImageFile() {
      return request.resource.contentType.matches('image/.*');
    }

    function isValidImageSize() {
      return request.resource.size < 5 * 1024 * 1024; // 5MB
    }

    function isDocumentFile() {
      return request.resource.contentType.matches('application/pdf');
    }

    function isValidDocumentSize() {
      return request.resource.size < 10 * 1024 * 1024; // 10MB
    }

    // Product Images
    match /products/{productId}/{allPaths=**} {
      allow read: if true; // Public read
      allow write: if isAuthenticated() &&
                      isImageFile() &&
                      isValidImageSize();
    }

    // Category Images
    match /categories/{categoryId}/{allPaths=**} {
      allow read: if true;
      allow write: if isAuthenticated() &&
                      isImageFile() &&
                      isValidImageSize();
    }

    // Vendor Files
    match /vendors/{vendorId}/{allPaths=**} {
      allow read: if isAuthenticated();
      allow write: if isAuthenticated() &&
                      ((isImageFile() && isValidImageSize()) ||
                       (isDocumentFile() && isValidDocumentSize()));
    }

    // Review Images
    match /reviews/{reviewId}/{allPaths=**} {
      allow read: if true;
      allow write: if isAuthenticated() &&
                      isImageFile() &&
                      isValidImageSize();
    }

    // User Avatars
    match /users/{userId}/avatar.jpg {
      allow read: if true;
      allow write: if request.auth != null &&
                      request.auth.uid == userId &&
                      isImageFile() &&
                      isValidImageSize();
    }
  }
}
```

Deploy rules:
```bash
firebase deploy --only storage:rules
```

---

## 6. Firestore Indexes

### Required Composite Indexes

Create `firestore.indexes.json`:

```json
{
  "indexes": [
    {
      "collectionGroup": "products",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "categoryId", "order": "ASCENDING" },
        { "fieldPath": "isFeatured", "order": "DESCENDING" },
        { "fieldPath": "dates.createdAt", "order": "DESCENDING" }
      ]
    },
    {
      "collectionGroup": "products",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "vendorId", "order": "ASCENDING" },
        { "fieldPath": "dates.createdAt", "order": "DESCENDING" }
      ]
    },
    {
      "collectionGroup": "products",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "isFeatured", "order": "DESCENDING" },
        { "fieldPath": "dates.createdAt", "order": "DESCENDING" }
      ]
    },
    {
      "collectionGroup": "products",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "price.amount", "order": "ASCENDING" },
        { "fieldPath": "dates.createdAt", "order": "DESCENDING" }
      ]
    },
    {
      "collectionGroup": "products",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "rating.average", "order": "DESCENDING" },
        { "fieldPath": "dates.createdAt", "order": "DESCENDING" }
      ]
    },
    {
      "collectionGroup": "products",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "tags", "arrayConfig": "CONTAINS" },
        { "fieldPath": "dates.createdAt", "order": "DESCENDING" }
      ]
    },
    {
      "collectionGroup": "reviews",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "productId", "order": "ASCENDING" },
        { "fieldPath": "dates.createdAt", "order": "DESCENDING" }
      ]
    },
    {
      "collectionGroup": "reviews",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "productId", "order": "ASCENDING" },
        { "fieldPath": "rating", "order": "DESCENDING" }
      ]
    },
    {
      "collectionGroup": "orders",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "userId", "order": "ASCENDING" },
        { "fieldPath": "dates.createdAt", "order": "DESCENDING" }
      ]
    },
    {
      "collectionGroup": "orders",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "userId", "order": "ASCENDING" },
        { "fieldPath": "status", "order": "ASCENDING" },
        { "fieldPath": "dates.createdAt", "order": "DESCENDING" }
      ]
    },
    {
      "collectionGroup": "vendors",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "isFeatured", "order": "DESCENDING" },
        { "fieldPath": "isActive", "order": "ASCENDING" },
        { "fieldPath": "rating.average", "order": "DESCENDING" }
      ]
    },
    {
      "collectionGroup": "vendors",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "isActive", "order": "ASCENDING" },
        { "fieldPath": "dates.createdAt", "order": "DESCENDING" }
      ]
    },
    {
      "collectionGroup": "vendorNotifications",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "vendorId", "order": "ASCENDING" },
        { "fieldPath": "isRead", "order": "ASCENDING" },
        { "fieldPath": "createdAt", "order": "DESCENDING" }
      ]
    }
  ],
  "fieldOverrides": []
}
```

Deploy indexes:
```bash
firebase deploy --only firestore:indexes
```

---

## 7. Cloud Functions

### Initialize Cloud Functions

```bash
cd functions
npm install
```

### Install Dependencies

```bash
npm install firebase-admin stripe nodemailer
npm install --save-dev @types/node
```

### Example Cloud Functions

Create `functions/src/index.ts`:

```typescript
import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import Stripe from 'stripe';

admin.initializeApp();
const db = admin.firestore();
const stripe = new Stripe(functions.config().stripe.secret_key, {
  apiVersion: '2023-10-16',
});

// Create order (called from client)
export const createOrder = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'Must be authenticated');
  }

  const { cartId, shippingAddressId, billingAddressId, shippingMethodId, paymentMethodId, notes } = data;
  const userId = context.auth.uid;

  return db.runTransaction(async (transaction) => {
    // Get cart
    const cartRef = db.collection('carts').doc(cartId);
    const cartDoc = await transaction.get(cartRef);
    if (!cartDoc.exists) throw new Error('Cart not found');

    const cart = cartDoc.data()!;
    if (cart.userId !== userId) throw new Error('Unauthorized');
    if (!cart.items || cart.items.length === 0) throw new Error('Cart is empty');

    // Validate inventory
    const productRefs = cart.items.map((item: any) =>
      db.collection('products').doc(item.productId)
    );
    const productDocs = await Promise.all(
      productRefs.map(ref => transaction.get(ref))
    );

    productDocs.forEach((productDoc, index) => {
      const product = productDoc.data()!;
      const item = cart.items[index];
      if (!product.inventory.isInStock || product.inventory.quantity < item.quantity) {
        throw new Error(`${product.name.en} is out of stock`);
      }
    });

    // Generate order number
    const orderNumber = await generateOrderNumber();

    // Create order
    const orderRef = db.collection('orders').doc();
    const order = {
      id: orderRef.id,
      orderNumber,
      userId,
      items: cart.items,
      totals: cart.totals,
      shippingAddress: (await transaction.get(db.collection('users').doc(userId))).data()!.addresses.find((a: any) => a.id === shippingAddressId),
      billingAddress: (await transaction.get(db.collection('users').doc(userId))).data()!.addresses.find((a: any) => a.id === billingAddressId),
      shippingMethod: (await transaction.get(db.collection('shippingMethods').doc(shippingMethodId))).data(),
      paymentMethod: (await transaction.get(db.collection('paymentMethods').doc(paymentMethodId))).data(),
      status: 'pending',
      timeline: [{
        status: 'pending',
        timestamp: admin.firestore.Timestamp.now(),
        note: 'Order created'
      }],
      notes: notes || '',
      dates: {
        createdAt: admin.firestore.Timestamp.now(),
        updatedAt: admin.firestore.Timestamp.now()
      }
    };

    transaction.set(orderRef, order);

    // Update inventory
    productDocs.forEach((productDoc, index) => {
      const newQuantity = productDoc.data()!.inventory.quantity - cart.items[index].quantity;
      transaction.update(productDoc.ref, {
        'inventory.quantity': newQuantity,
        'inventory.isInStock': newQuantity > 0
      });
    });

    // Clear cart
    transaction.update(cartRef, {
      items: [],
      totals: { subtotal: { amount: 0, currency: 'USD' }, shipping: { amount: 0, currency: 'USD' }, tax: { amount: 0, currency: 'USD' }, discount: { amount: 0, currency: 'USD' }, total: { amount: 0, currency: 'USD' } },
      promoCode: null,
      lastUpdated: admin.firestore.Timestamp.now()
    });

    return order;
  });
});

// Process payment
export const processPayment = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'Must be authenticated');
  }

  const { orderId, paymentMethodId } = data;
  const userId = context.auth.uid;

  const orderRef = db.collection('orders').doc(orderId);
  const orderDoc = await orderRef.get();
  if (!orderDoc.exists) throw new Error('Order not found');

  const order = orderDoc.data()!;
  if (order.userId !== userId) throw new Error('Unauthorized');
  if (order.status !== 'pending') throw new Error('Order already processed');

  if (order.paymentMethod.type === 'cash_on_delivery') {
    await orderRef.update({
      status: 'confirmed',
      timeline: admin.firestore.FieldValue.arrayUnion({
        status: 'confirmed',
        timestamp: admin.firestore.Timestamp.now(),
        note: 'Order confirmed - Cash on delivery'
      })
    });
  } else {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(order.totals.total.amount * 100),
      currency: order.totals.total.currency.toLowerCase(),
      payment_method: paymentMethodId,
      confirm: true,
      metadata: { orderId, userId }
    });

    if (paymentIntent.status === 'succeeded') {
      await orderRef.update({
        status: 'confirmed',
        paymentIntentId: paymentIntent.id,
        timeline: admin.firestore.FieldValue.arrayUnion({
          status: 'confirmed',
          timestamp: admin.firestore.Timestamp.now(),
          note: 'Payment successful'
        })
      });
    } else {
      throw new Error('Payment failed');
    }
  }

  const updatedOrder = (await orderRef.get()).data();
  return updatedOrder;
});

// On review create, update product rating
export const onReviewCreate = functions.firestore
  .document('reviews/{reviewId}')
  .onCreate(async (snapshot, context) => {
    const review = snapshot.data();
    const productRef = db.collection('products').doc(review.productId);

    await db.runTransaction(async (transaction) => {
      const productDoc = await transaction.get(productRef);
      const product = productDoc.data()!;

      const currentAverage = product.rating?.average || 0;
      const currentCount = product.rating?.count || 0;
      const newCount = currentCount + 1;
      const newAverage = ((currentAverage * currentCount) + review.rating) / newCount;

      const distribution = product.rating?.distribution || { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
      distribution[review.rating] = (distribution[review.rating] || 0) + 1;

      transaction.update(productRef, {
        'rating.average': newAverage,
        'rating.count': newCount,
        'rating.distribution': distribution
      });
    });
  });

// Helper function to generate order number
async function generateOrderNumber(): Promise<string> {
  const date = new Date();
  const dateStr = date.toISOString().split('T')[0].replace(/-/g, '');

  const counterRef = db.collection('counters').doc('orders');
  const counterDoc = await counterRef.get();

  let count = 1;
  if (counterDoc.exists) {
    count = counterDoc.data()!.count + 1;
  }

  await counterRef.set({ count }, { merge: true });

  return `ORD-${dateStr}-${String(count).padStart(4, '0')}`;
}
```

Deploy functions:
```bash
firebase deploy --only functions
```

---

## 8. Search Integration

### Option 1: Algolia (Recommended)

1. Create Algolia account
2. Install Firebase Extension:
   ```bash
   firebase ext:install algolia/firestore-algolia-search
   ```
3. Configure extension:
   - Collection path: `products`
   - Algolia credentials
   - Fields to index

### Option 2: Typesense

1. Deploy Typesense Cloud
2. Create collection schema
3. Implement sync Cloud Function
4. Install Typesense client

See `firebase-search.repository.ts` for implementation details.

---

## 9. Payment Integration

### Stripe Setup

1. Create Stripe account
2. Get API keys
3. Configure webhook endpoint
4. Set up Firebase Config:
   ```bash
   firebase functions:config:set stripe.secret_key="sk_test_..."
   ```

### PayPal Setup (Optional)

1. Create PayPal developer account
2. Create app
3. Get credentials
4. Implement PayPal SDK

---

## 10. Deployment

### Deploy All Services

```bash
# Deploy everything
firebase deploy

# Deploy specific services
firebase deploy --only firestore:rules
firebase deploy --only firestore:indexes
firebase deploy --only functions
firebase deploy --only storage:rules
firebase deploy --only hosting
```

### Production Checklist

- [ ] Security rules tested
- [ ] Indexes created
- [ ] Cloud Functions deployed
- [ ] Environment variables configured
- [ ] Search service integrated
- [ ] Payment provider configured
- [ ] Email templates customized
- [ ] Analytics enabled
- [ ] Monitoring configured
- [ ] Backup enabled
- [ ] Budget alerts set

### Monitoring

- Enable Firebase Performance Monitoring
- Set up Firestore usage alerts
- Monitor Cloud Functions execution
- Track authentication metrics
- Set up error reporting

---

## Additional Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [AngularFire Guide](https://github.com/angular/angularfire)
- [Firestore Best Practices](https://firebase.google.com/docs/firestore/best-practices)
- [Security Rules Reference](https://firebase.google.com/docs/rules)
- [Cloud Functions Samples](https://github.com/firebase/functions-samples)

---

## Support

For issues or questions:
- Firebase Support: https://firebase.google.com/support
- AngularFire GitHub: https://github.com/angular/angularfire/issues
- Stack Overflow: Tag with `firebase`, `firestore`, `angularfire`
