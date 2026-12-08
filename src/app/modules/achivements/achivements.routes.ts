// ===== Routes =====
// Public
// GET    /api/achievements              -> list (title, slug, coverImage)
// GET    /api/achievements/:slug        -> full detail (images, detailsMarkdown)

// Admin (protected)
// POST   /api/admin/achievements        -> create
// PUT    /api/admin/achievements/:id    -> update
// DELETE /api/admin/achievements/:id    -> delete (also calls existing image-delete API for cleanup)
