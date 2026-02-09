"""
Modèles Offre d'emploi et Candidature.
"""
from django.db import models
from django.conf import settings


class Offre(models.Model):
    """Offre d'emploi créée par un RH."""
    titre = models.CharField(max_length=200)
    description = models.TextField()
    lieu = models.CharField(max_length=200, blank=True)
    type_contrat = models.CharField(max_length=100, blank=True)  # CDI, CDD, Stage, etc.
    date_creation = models.DateTimeField(auto_now_add=True)
    date_modification = models.DateTimeField(auto_now=True)
    auteur = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='offres',
    )
    active = models.BooleanField(default=True)

    class Meta:
        ordering = ['-date_creation']
        verbose_name = 'Offre d\'emploi'
        verbose_name_plural = 'Offres d\'emploi'

    def __str__(self):
        return self.titre


class Candidature(models.Model):
    """Candidature d'un candidat à une offre."""
    class Statut(models.TextChoices):
        EN_ATTENTE = 'EN_ATTENTE', 'En attente'
        EN_COURS = 'EN_COURS', 'En cours'
        ACCEPTEE = 'ACCEPTEE', 'Acceptée'
        REFUSEE = 'REFUSEE', 'Refusée'

    offre = models.ForeignKey(
        Offre,
        on_delete=models.CASCADE,
        related_name='candidatures',
    )
    candidat = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='candidatures',
    )
    message = models.TextField(blank=True)
    cv_url = models.URLField(blank=True)  # optionnel : lien vers CV
    statut = models.CharField(
        max_length=20,
        choices=Statut.choices,
        default=Statut.EN_ATTENTE,
    )
    date_candidature = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-date_candidature']
        unique_together = ['offre', 'candidat']
        verbose_name = 'Candidature'
        verbose_name_plural = 'Candidatures'

    def __str__(self):
        return f'{self.candidat.email} → {self.offre.titre}'
