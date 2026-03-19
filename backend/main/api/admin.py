from django.contrib import admin
from .models import Profil, Telephone, Experience, Tache


@admin.register(Telephone)
class TelephoneAdmin(admin.ModelAdmin):
    list_display = ('numero',)
    search_fields = ('numero',)


@admin.register(Profil)
class ProfilAdmin(admin.ModelAdmin):
    list_display = (
        'nom_complet',
        'photo',
        'photo_footer',
        'age',
        'etat_civil',
        'nationalite',
        'email',
        'fne_code',
        'profession'
    )

    search_fields = (
        'nom_complet',
        'email',
        'fne_code',
        'profession'
    )


    filter_horizontal = ('telephones',)

    fieldsets = (
        ("Informations personnelles", {
            'fields': ('nom_complet', 'photo', 'photo_footer', 'age', 'etat_civil', 'nationalite')
        }),
        ("Contact", {
            'fields': ('email', 'telephones')
        }),
        ("Informations professionnelles", {
            'fields': ('fne_code', 'profession', 'slogan')
        }),
    )

    # 🔒 Empêche d'ajouter plusieurs profils
    def has_add_permission(self, request):
        if Profil.objects.exists():
            return False
        return True




class TacheInline(admin.TabularInline):
    model = Tache
    extra = 1  # nombre de champs vides


@admin.register(Experience)
class ExperienceAdmin(admin.ModelAdmin):
    list_display = ('titre', 'entreprise', 'date_debut', 'date_fin')
    inlines = [TacheInline]
