from django.urls import path
from .views import ExperienceAPIView, ProfilAPIView

urlpatterns = [
    path('profil/', ProfilAPIView.as_view(), name='profil-api'),
    path('experiences/', ExperienceAPIView.as_view(), name='experience-api'),
]
