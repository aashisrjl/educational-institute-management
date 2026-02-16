from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView

urlpatterns = [
    # Django Admin, use {% url 'admin:index' %}
    path(settings.ADMIN_URL, admin.site.urls),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

# API URLS
urlpatterns += [
    path("api/v1/", include("edu_platform.api.v1.urls", namespace="api_v1")),
]

# Swagger URLS
urlpatterns += [
    path("api/schema/", SpectacularAPIView.as_view(), name="api-schema"),
    path(
        "api/docs/",
        SpectacularSwaggerView.as_view(url_name="api-schema"),
        name="api-docs",
    ),
]

# Django-silk
# if settings.DEBUG:
#     urlpatterns += [
#         path("silk/", include("silk.urls", namespace="silk")),
#     ]

handler404 = "edu_platform.core.views.page_not_found"

admin.site.site_header = "Edu-Platform"
admin.site.site_title = "Edu-Platform Backend Admin Portal"
admin.site.index_title = "Welcome to Edu-Platform Portal"
