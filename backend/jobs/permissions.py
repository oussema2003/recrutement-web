from rest_framework import permissions


class IsRH(permissions.BasePermission):
    """Accès réservé aux utilisateurs avec le rôle RH."""
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.is_rh


class IsCandidat(permissions.BasePermission):
    """Accès réservé aux candidats."""
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.is_candidat


class IsAuteurOffre(permissions.BasePermission):
    """Modification/suppression réservée à l'auteur de l'offre."""
    def has_object_permission(self, request, view, obj):
        return obj.auteur == request.user
