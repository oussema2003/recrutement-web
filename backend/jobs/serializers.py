from rest_framework import serializers
from django.contrib.auth import get_user_model

from .models import Offre, Candidature

User = get_user_model()


class OffreListSerializer(serializers.ModelSerializer):
    """Liste des offres (aperçu)."""
    auteur_email = serializers.EmailField(source='auteur.email', read_only=True)
    nb_candidatures = serializers.SerializerMethodField()

    class Meta:
        model = Offre
        fields = [
            'id', 'titre', 'lieu', 'type_contrat', 'date_creation',
            'auteur_email', 'active', 'nb_candidatures',
        ]

    def get_nb_candidatures(self, obj):
        return obj.candidatures.count()


class OffreDetailSerializer(serializers.ModelSerializer):
    """Détail d'une offre (pour lecture/édition)."""
    auteur_email = serializers.EmailField(source='auteur.email', read_only=True)

    class Meta:
        model = Offre
        fields = [
            'id', 'titre', 'description', 'lieu', 'type_contrat',
            'date_creation', 'date_modification', 'auteur', 'auteur_email', 'active',
        ]
        read_only_fields = ['auteur', 'date_creation']


class OffreCreateUpdateSerializer(serializers.ModelSerializer):
    """Création / mise à jour d'une offre (RH)."""
    class Meta:
        model = Offre
        fields = ['titre', 'description', 'lieu', 'type_contrat', 'active']


class CandidatMinimalSerializer(serializers.ModelSerializer):
    """Infos minimales candidat pour liste RH."""
    class Meta:
        model = User
        fields = ['id', 'email', 'first_name', 'last_name', 'phone']


class CandidatureSerializer(serializers.ModelSerializer):
    """Candidature (lecture)."""
    candidat = CandidatMinimalSerializer(read_only=True)
    offre_titre = serializers.CharField(source='offre.titre', read_only=True)

    class Meta:
        model = Candidature
        fields = [
            'id', 'offre', 'offre_titre', 'candidat', 'message', 'cv_url',
            'statut', 'date_candidature',
        ]
        read_only_fields = ['candidat', 'date_candidature']


class CandidatureCreateSerializer(serializers.ModelSerializer):
    """Postuler à une offre (candidat)."""
    class Meta:
        model = Candidature
        fields = ['offre', 'message', 'cv_url']

    def validate_offre(self, value):
        if not value.active:
            raise serializers.ValidationError('Cette offre n\'est plus disponible.')
        if Candidature.objects.filter(offre=value, candidat=self.context['request'].user).exists():
            raise serializers.ValidationError('Vous avez déjà postulé à cette offre.')
        return value

    def create(self, validated_data):
        validated_data['candidat'] = self.context['request'].user
        return super().create(validated_data)


class CandidatureUpdateStatutSerializer(serializers.ModelSerializer):
    """Mise à jour du statut par le RH."""
    class Meta:
        model = Candidature
        fields = ['statut']
