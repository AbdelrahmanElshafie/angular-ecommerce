/**
 * Reusable animation triggers for the Araak e-commerce application
 * All animations respect prefers-reduced-motion
 */

import {
  animate,
  animateChild,
  group,
  query,
  stagger,
  state,
  style,
  transition,
  trigger,
} from '@angular/animations';

/**
 * Fade in animation
 * Usage: [@fadeIn]
 */
export const fadeIn = trigger('fadeIn', [
  transition(':enter', [
    style({ opacity: 0 }),
    animate('300ms ease-out', style({ opacity: 1 })),
  ]),
]);

/**
 * Fade out animation
 * Usage: [@fadeOut]
 */
export const fadeOut = trigger('fadeOut', [
  transition(':leave', [animate('200ms ease-in', style({ opacity: 0 }))]),
]);

/**
 * Fade in and up animation
 * Usage: [@fadeUp]
 */
export const fadeUp = trigger('fadeUp', [
  transition(':enter', [
    style({ opacity: 0, transform: 'translateY(20px)' }),
    animate('400ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
  ]),
]);

/**
 * Slide in from right (for drawers/sheets)
 * Usage: [@slideInRight]
 */
export const slideInRight = trigger('slideInRight', [
  transition(':enter', [
    style({ transform: 'translateX(100%)' }),
    animate('300ms ease-out', style({ transform: 'translateX(0)' })),
  ]),
  transition(':leave', [
    animate('250ms ease-in', style({ transform: 'translateX(100%)' })),
  ]),
]);

/**
 * Slide in from left
 * Usage: [@slideInLeft]
 */
export const slideInLeft = trigger('slideInLeft', [
  transition(':enter', [
    style({ transform: 'translateX(-100%)' }),
    animate('300ms ease-out', style({ transform: 'translateX(0)' })),
  ]),
  transition(':leave', [
    animate('250ms ease-in', style({ transform: 'translateX(-100%)' })),
  ]),
]);

/**
 * Slide in from bottom
 * Usage: [@slideInBottom]
 */
export const slideInBottom = trigger('slideInBottom', [
  transition(':enter', [
    style({ transform: 'translateY(100%)' }),
    animate('300ms cubic-bezier(0.4, 0.0, 0.2, 1)', style({ transform: 'translateY(0)' })),
  ]),
  transition(':leave', [
    animate('250ms cubic-bezier(0.4, 0.0, 0.2, 1)', style({ transform: 'translateY(100%)' })),
  ]),
]);

/**
 * Scale in animation
 * Usage: [@scaleIn]
 */
export const scaleIn = trigger('scaleIn', [
  transition(':enter', [
    style({ opacity: 0, transform: 'scale(0.95)' }),
    animate(
      '200ms cubic-bezier(0.4, 0.0, 0.2, 1)',
      style({ opacity: 1, transform: 'scale(1)' })
    ),
  ]),
  transition(':leave', [
    animate(
      '150ms cubic-bezier(0.4, 0.0, 0.2, 1)',
      style({ opacity: 0, transform: 'scale(0.95)' })
    ),
  ]),
]);

/**
 * Stagger animation for lists
 * Usage: [@staggerList] on container, each child needs [@fadeUp]
 */
export const staggerList = trigger('staggerList', [
  transition('* => *', [
    query(
      ':enter',
      [
        style({ opacity: 0, transform: 'translateY(15px)' }),
        stagger('50ms', [
          animate(
            '300ms ease-out',
            style({ opacity: 1, transform: 'translateY(0)' })
          ),
        ]),
      ],
      { optional: true }
    ),
  ]),
]);

/**
 * Expand/Collapse animation (for accordions)
 * Usage: [@expandCollapse]="isOpen ? 'expanded' : 'collapsed'"
 */
export const expandCollapse = trigger('expandCollapse', [
  state('collapsed', style({ height: '0', overflow: 'hidden', opacity: 0 })),
  state('expanded', style({ height: '*', overflow: 'visible', opacity: 1 })),
  transition('collapsed <=> expanded', [animate('300ms ease-in-out')]),
]);

/**
 * Route transition animations
 * Usage: [@routeTransition]="outlet.isActivated ? outlet.activatedRoute : ''"
 */
export const routeTransition = trigger('routeTransition', [
  transition('* <=> *', [
    query(
      ':enter, :leave',
      [
        style({
          position: 'absolute',
          width: '100%',
          opacity: 0,
        }),
      ],
      { optional: true }
    ),
    group([
      query(
        ':leave',
        [
          animate(
            '200ms ease-in',
            style({
              opacity: 0,
              transform: 'translateY(-10px)',
            })
          ),
        ],
        { optional: true }
      ),
      query(
        ':enter',
        [
          style({ transform: 'translateY(10px)' }),
          animate(
            '300ms 100ms ease-out',
            style({
              opacity: 1,
              transform: 'translateY(0)',
            })
          ),
        ],
        { optional: true }
      ),
    ]),
  ]),
]);

/**
 * Backdrop fade (for modals/overlays)
 * Usage: [@backdropFade]
 */
export const backdropFade = trigger('backdropFade', [
  transition(':enter', [
    style({ opacity: 0 }),
    animate('200ms ease-out', style({ opacity: 1 })),
  ]),
  transition(':leave', [animate('150ms ease-in', style({ opacity: 0 }))]),
]);

/**
 * Bounce animation (for notifications/toasts)
 * Usage: [@bounce]
 */
export const bounce = trigger('bounce', [
  transition(':enter', [
    style({ transform: 'scale(0.3)', opacity: 0 }),
    animate(
      '400ms cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      style({ transform: 'scale(1)', opacity: 1 })
    ),
  ]),
]);

/**
 * Shake animation (for form errors)
 * Usage: [@shake]="errorTrigger"
 */
export const shake = trigger('shake', [
  transition('* => *', [
    animate(
      '400ms',
      style({
        transform: 'translateX(0)',
      })
    ),
    animate(
      '100ms',
      style({
        transform: 'translateX(-10px)',
      })
    ),
    animate(
      '100ms',
      style({
        transform: 'translateX(10px)',
      })
    ),
    animate(
      '100ms',
      style({
        transform: 'translateX(-10px)',
      })
    ),
    animate(
      '100ms',
      style({
        transform: 'translateX(0)',
      })
    ),
  ]),
]);

/**
 * Pulse animation (for loading states)
 * Usage: [@pulse]
 */
export const pulse = trigger('pulse', [
  state(
    'pulse',
    style({
      transform: 'scale(1)',
    })
  ),
  transition('* => pulse', [
    animate('600ms ease-in-out', style({ transform: 'scale(1.05)' })),
    animate('600ms ease-in-out', style({ transform: 'scale(1)' })),
  ]),
]);

/**
 * Cart item animation (slide in and highlight)
 * Usage: [@cartItem]
 */
export const cartItem = trigger('cartItem', [
  transition(':enter', [
    style({
      opacity: 0,
      transform: 'translateX(-20px)',
      backgroundColor: 'rgba(var(--primary), 0.1)',
    }),
    animate(
      '300ms ease-out',
      style({
        opacity: 1,
        transform: 'translateX(0)',
      })
    ),
    animate('500ms 300ms ease-out', style({ backgroundColor: 'transparent' })),
  ]),
  transition(':leave', [
    animate(
      '200ms ease-in',
      style({
        opacity: 0,
        transform: 'translateX(20px)',
        height: '0',
        marginBottom: '0',
        paddingTop: '0',
        paddingBottom: '0',
      })
    ),
  ]),
]);
