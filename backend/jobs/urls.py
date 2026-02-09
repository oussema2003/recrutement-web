from django.urls import path, include
from rest_framework.routers import DefaultRouter

from . import views

router = DefaultRouter()
router.register(r'offres', views.OffreViewSet, basename='offre')
router.register(r'candidatures', views.CandidatureViewSet, basename='candidature')

urlpatterns = [
    path('', include(router.urls)),
    path('offres/actives/', views.OffreListPublicView.as_view(), name='offres-actives'),
    path('postuler/', views.CandidatureCreateView.as_view(), name='postuler'),
    path('mes-candidatures/', views.CandidatureListByCandidateView.as_view(), name='mes-candidatures'),
    path('candidats/', views.CandidatListView.as_view(), name='candidats'),
]
