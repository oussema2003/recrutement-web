"""
Modèle utilisateur personnalisé avec rôles RH et Candidat.
"""
from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    """Utilisateur avec rôle (RH ou Candidat)."""
    class Role(models.TextChoices):
        RH = 'RH', 'Employeur (RH)'
        CANDIDAT = 'CANDIDAT', 'Candidat'

    email = models.EmailField(unique=True)
    role = models.CharField(
        max_length=10,
        choices=Role.choices,
        default=Role.CANDIDAT,
    )
    phone = models.CharField(max_length=20, blank=True)

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username']

    def __str__(self):
        return self.email

    @property
    def is_rh(self):
        return self.role == self.Role.RH

    @property
    def is_candidat(self):
        return self.role == self.Role.CANDIDAT
