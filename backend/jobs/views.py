from rest_framework import generics
from rest_framework.viewsets import ModelViewSet
from django.contrib.auth import get_user_model

from .models import Offre, Candidature
from .serializers import (
    OffreListSerializer,
    OffreDetailSerializer,
    OffreCreateUpdateSerializer,
    CandidatureSerializer,
    CandidatureCreateSerializer,
    CandidatureUpdateStatutSerializer,
    CandidatMinimalSerializer,
)
from .permissions import IsRH, IsCandidat, IsAuteurOffre

User = get_user_model()


# --- Offres ---

class OffreViewSet(ModelViewSet):
    """
    Liste : tout le monde (authentifié).
    Create : RH seulement.
    Update/Delete : auteur de l'offre (RH).
    """
    queryset = Offre.objects.all()

    def get_serializer_class(self):
        if self.action == 'list':
            return OffreListSerializer
        if self.action in ('create', 'update', 'partial_update'):
            return OffreCreateUpdateSerializer
        return OffreDetailSerializer

    def get_permissions(self):
        if self.action in ('create',):
            return [IsRH()]
        if self.action in ('update', 'partial_update', 'destroy'):
            return [IsRH(), IsAuteurOffre()]
        return []  # list, retrieve : IsAuthenticated par défaut

    def perform_create(self, serializer):
        serializer.save(auteur=self.request.user)


class OffreListPublicView(generics.ListAPIView):
    """Liste des offres actives (pour candidats)."""
    serializer_class = OffreListSerializer
    queryset = Offre.objects.filter(active=True)


# --- Candidatures ---

class CandidatureCreateView(generics.CreateAPIView):
    """Postuler à une offre (candidat)."""
    serializer_class = CandidatureCreateSerializer
    permission_classes = [IsCandidat]


class CandidatureListByCandidateView(generics.ListAPIView):
    """Mes candidatures (candidat)."""
    serializer_class = CandidatureSerializer
    permission_classes = [IsCandidat]

    def get_queryset(self):
        return Candidature.objects.filter(candidat=self.request.user)


# --- RH : liste des candidats et gestion des candidatures ---

class CandidatListView(generics.ListAPIView):
    """Liste des candidats inscrits (RH uniquement)."""
    serializer_class = CandidatMinimalSerializer
    permission_classes = [IsRH]
    queryset = User.objects.filter(role=User.Role.CANDIDAT).order_by('-date_joined')


class CandidatureViewSet(ModelViewSet):
    """
    RH : liste toutes les candidatures, peut mettre à jour le statut.
    """
    permission_classes = [IsRH]
    queryset = Candidature.objects.all()
    serializer_class = CandidatureSerializer

    def get_serializer_class(self):
        if self.action in ('update', 'partial_update'):
            return CandidatureUpdateStatutSerializer
        return CandidatureSerializer

    def get_queryset(self):
        qs = super().get_queryset()
        offre_id = self.request.query_params.get('offre')
        if offre_id:
            qs = qs.filter(offre_id=offre_id)
        return qs
