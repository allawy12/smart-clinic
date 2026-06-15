# Smart Clinic — API Documentation

Base URL: `http://localhost:3000/api`

## Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /auth/login | تسجيل الدخول |
| GET  | /auth/me    | بيانات المستخدم الحالي |
| POST | /auth/logout | تسجيل الخروج |

## Patients
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | /patients?search= | كل المرضى / بحث |
| GET    | /patients/:id     | ملف مريض كامل |
| POST   | /patients         | إضافة مريض |
| PUT    | /patients/:id     | تعديل مريض |
| DELETE | /patients/:id     | حذف مريض |

## Appointments
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | /appointments          | كل المواعيد |
| GET    | /appointments/today    | مواعيد اليوم |
| POST   | /appointments          | حجز موعد |
| PATCH  | /appointments/:id/advance  | تقديم Workflow |
| PATCH  | /appointments/:id/noshow   | تسجيل غياب |
| PATCH  | /appointments/:id/cancel   | إلغاء |
| PATCH  | /appointments/:id/deposit  | تأكيد ديبوزت |

## Billing
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | /billing         | كل الفواتير |
| GET    | /billing/summary | ملخص مالي |
| POST   | /billing         | فاتورة جديدة |

## Queue
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | /queue                       | الطابور الحالي |
| POST   | /queue/call-next             | استدعاء التالي |
| POST   | /queue/no-show               | تسجيل غياب |
| GET    | /queue/waitlist              | قائمة الانتظار |
| POST   | /queue/waitlist              | إضافة للـ Waitlist |
| POST   | /queue/waitlist/:id/promote  | ترقية من Waitlist |

## Emergency
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | /emergency/status          | حالة الطوارئ |
| PATCH  | /emergency/toggle          | فتح/إغلاق الوحدة |
| POST   | /emergency/case            | تسجيل حالة طارئة |
| GET    | /emergency/closing-report  | تقرير التقفيل |

## Response Format
```json
{ "success": true, "message": "تم بنجاح", "data": {} }
```
