from django.contrib import admin
from .models import Offre, Candidature


@admin.register(Offre)
class OffreAdmin(admin.ModelAdmin):
    list_display = ('titre', 'auteur', 'lieu', 'active', 'date_creation')
    list_filter = ('active', 'type_contrat')
    search_fields = ('titre', 'description')


@admin.register(Candidature)
class CandidatureAdmin(admin.ModelAdmin):
    list_display = ('offre', 'candidat', 'statut', 'date_candidature')
    list_filter = ('statut',)
