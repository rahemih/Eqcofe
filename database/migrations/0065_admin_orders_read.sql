BEGIN;

INSERT INTO admin.permissions(key,module,name_fa,description_fa,risk_level) VALUES
 ('orders.view','orders','مشاهدهٔ سفارش‌های مدیریتی','خواندن نمای محدود و تاریخچهٔ سفارش؛ بدون تغییر وضعیت', 'normal')
ON CONFLICT (key) DO NOTHING;

-- Existing system administrators only; custom roles require an explicit grant.
INSERT INTO admin.role_permissions(role_id,permission_id)
SELECT r.id,p.id FROM admin.roles r CROSS JOIN admin.permissions p
WHERE r.key='superadmin' AND r.is_system AND p.key='orders.view'
ON CONFLICT DO NOTHING;

CREATE INDEX IF NOT EXISTS ix_orders_staff_created_id ON orders.orders(created_at DESC,id DESC);

COMMIT;
