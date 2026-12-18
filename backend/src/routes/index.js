const express = require('express');
const homeRoutes = require('./home.routes');

const authRoutes = require('../modules/auth/auth.routes');
const usersRoutes = require('../modules/users/users.routes');
const propertiesRoutes = require('../modules/properties/properties.routes');
const designsRoutes = require('../modules/designs/designs.routes');
const consultationsRoutes = require('../modules/consultations/consultations.routes');
const cartRoutes = require('../modules/cart/cart.routes');
const ordersRoutes = require('../modules/orders/orders.routes');
const aiRoutes = require('../modules/ai/ai.routes');
const projectsRoutes = require('../modules/projects/projects.routes');
const homesRoutes = require('../modules/homes/homes.routes');
const landsRoutes = require('../modules/lands/lands.routes');
const messagesRoutes = require('../modules/messages/messages.routes');
const notificationsRoutes = require('../modules/notifications/notifications.routes');
const architectsRoutes = require('../modules/architects/architects.routes');
const paymentsRoutes = require('../modules/payments/payments.routes');
const supportRoutes = require('../modules/support/support.routes');
const reviewsRoutes = require('../modules/reviews/reviews.routes');
const dashboardRoutes = require('../modules/dashboard/dashboard.routes');
const auditRoutes = require('../modules/audit/audit.routes');
const settingsRoutes = require('../modules/settings/settings.routes');
const journeyRoutes = require('../modules/journey/journey.routes');
const areasRoutes = require('../modules/areas/areas.routes');
const aboutRoutes = require('../modules/about/about.routes');
const virtualTourRoutes = require('../modules/virtualTour/virtualTour.routes');
const uploadRoutes = require('../modules/upload/upload.routes');
const articlesRoutes = require('../modules/articles/articles.routes');

const router = express.Router();

const defaultRoutes = [
  {
    path: '/home',
    route: homeRoutes,
  },
  {
    path: '/auth',
    route: authRoutes,
  },
  {
    path: '/users',
    route: usersRoutes,
  },
  {
    path: '/properties',
    route: propertiesRoutes,
  },
  {
    path: '/designs',
    route: designsRoutes,
  },
  {
    path: '/consultations',
    route: consultationsRoutes,
  },
  {
    path: '/cart',
    route: cartRoutes,
  },
  {
    path: '/orders',
    route: ordersRoutes,
  },
  {
    path: '/ai',
    route: aiRoutes,
  },
  {
    path: '/projects',
    route: projectsRoutes,
  },
  {
    path: '/homes',
    route: homesRoutes,
  },
  {
    path: '/lands',
    route: landsRoutes,
  },
  {
    path: '/messages',
    route: messagesRoutes,
  },
  {
    path: '/notifications',
    route: notificationsRoutes,
  },
  {
    path: '/architects',
    route: architectsRoutes,
  },
  {
    path: '/payments',
    route: paymentsRoutes,
  },
  {
    path: '/support',
    route: supportRoutes,
  },
  {
    path: '/reviews',
    route: reviewsRoutes,
  },
  {
    path: '/dashboard',
    route: dashboardRoutes,
  },
  {
    path: '/audit',
    route: auditRoutes,
  },
  {
    path: '/settings',
    route: settingsRoutes,
  },
  {
    path: '/journey',
    route: journeyRoutes,
  },
  {
    path: '/areas',
    route: areasRoutes,
  },
  {
    path: '/about',
    route: aboutRoutes,
  },
  {
    path: '/virtual-tours',
    route: virtualTourRoutes,
  },
  {
    path: '/upload',
    route: uploadRoutes,
  },
  {
    path: '/articles',
    route: articlesRoutes,
  }
];

defaultRoutes.forEach((route) => {
  router.use(route.path, route.route);
});

module.exports = router;
