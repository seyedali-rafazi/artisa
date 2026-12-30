export const queryKeys = {
  auth: {
    profile: ['user-profile'] as const,
    sessions: ['user-sessions'] as const,
  },
  favorites: {
    all: ['favorites'] as const,
    ids: ['favorites', 'ids'] as const,
    list: ['favorites', 'list'] as const,
  },
  products: {
    all: ['products'] as const,
    list: (params?: unknown) => ['products', params] as const,
    detail: (id: string) => ['product', id] as const,
    stockCheck: (ids: string[]) => ['products-stock-check', ids] as const,
  },
  orders: {
    user: ['user-orders'] as const,
    track: (orderId: string) => ['track-order', orderId] as const,
  },
  addresses: {
    all: ['addresses'] as const,
  },
  banners: {
    all: ['banners'] as const,
    active: ['banners', 'active'] as const,
    admin: (params?: unknown) => ['admin-banners', params] as const,
    detail: (id: string) => ['admin-banner', id] as const,
  },
  specialOffers: {
    active: ['special-offers', 'active'] as const,
    admin: (params?: unknown) => ['admin-special-offers', params] as const,
  },
  blog: {
    all: ['blog-articles'] as const,
    detail: (id: string) => ['blog-article', id] as const,
  },
  comments: {
    product: (productId: string) => ['comments', productId] as const,
    admin: (params?: unknown) => ['admin-comments', params] as const,
  },
  faqs: {
    public: ['faqs'] as const,
    admin: (params?: unknown) => ['admin-faqs', params] as const,
  },
  contactMessages: {
    admin: (params?: unknown) => ['admin-contact-messages', params] as const,
  },
  newsletter: {
    admin: (params?: unknown) => ['admin-newsletter', params] as const,
  },
  admin: {
    stats: ['admin-stats'] as const,
    products: (params?: unknown) => ['admin-products', params] as const,
    orders: (params?: unknown) => ['admin-orders', params] as const,
    orderDetail: (id: string) => ['admin-order', id] as const,
    users: (params?: unknown) => ['admin-users', params] as const,
    userDetail: (id: string) => ['admin-user', id] as const,
    admins: (params?: unknown) => ['admin-admins', params] as const,
    auditLogs: (params?: unknown) => ['admin-audit-logs', params] as const,
    blog: (params?: unknown) => ['admin-blog', params] as const,
    specSettings: ['specification-settings'] as const,
  },
} as const;
