from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from .serializers import UserSerializer


class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    """Ajoute les infos user (dont role) dans la réponse login."""
    def validate(self, attrs):
        data = super().validate(attrs)
        data['user'] = UserSerializer(self.user).data
        return data
