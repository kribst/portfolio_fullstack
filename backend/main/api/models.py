from django.db import models

class Telephone(models.Model):
    numero = models.CharField(max_length=20)

    def __str__(self):
        return self.numero


class Profil(models.Model):
    ETAT_CIVIL_CHOICES = [
        ('celibataire', 'Célibataire'),
        ('en_couple', 'En couple'),
        ('marie', 'Marié'),
        ('autre', 'Autre'),
    ]

    nom_complet = models.CharField(max_length=255)
    photo = models.ImageField(upload_to='profil/', null=True, blank=True)
    photo_footer = models.ImageField(upload_to='profil/', null=True, blank=True)
    age = models.IntegerField()
    etat_civil = models.CharField(
        max_length=20,
        choices=ETAT_CIVIL_CHOICES,
        default='celibataire'
    )
    nationalite = models.CharField(max_length=100)
    telephones = models.ManyToManyField(Telephone)
    email = models.EmailField()
    fne_code = models.CharField(max_length=100)
    profession = models.CharField(max_length=255)
    slogan = models.TextField()

    def save(self, *args, **kwargs):
        if not self.pk and Profil.objects.exists():
            raise ValueError("Un seul profil est autorisé.")
        super().save(*args, **kwargs)

    def __str__(self):
        return self.nom_complet



class Experience(models.Model):
    titre = models.CharField(max_length=255)
    entreprise = models.CharField(max_length=255)
    date_debut = models.DateField()
    date_fin = models.DateField(null=True, blank=True)
    lieu = models.CharField(max_length=255)


    class Meta:
        ordering = ['-date_debut']

    def __str__(self):
        return f"{self.titre} - {self.entreprise}"


class Tache(models.Model):
    experience = models.ForeignKey(
        Experience,
        related_name='taches',
        on_delete=models.CASCADE
    )
    titre_de_la_mission = models.CharField(max_length=255)
    contenu = models.TextField()

    def __str__(self):
        return self.contenu[:50]