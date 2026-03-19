from rest_framework import serializers
from .models import Profil, Telephone, Experience, Tache


class TelephoneSerializer(serializers.ModelSerializer):
    class Meta:
        model = Telephone
        fields = ['id', 'numero']


class ProfilSerializer(serializers.ModelSerializer):
    telephones = TelephoneSerializer(many=True)
    etat_civil_display = serializers.CharField(
        source='get_etat_civil_display',
        read_only=True
    )

    class Meta:
        model = Profil
        fields = [
            'id',
            'nom_complet',
            'photo',
            'photo_footer',
            'age',
            'etat_civil',
            'etat_civil_display',
            'nationalite',
            'telephones',
            'email',
            'fne_code',
            'profession',
            'slogan'
        ]

    def create(self, validated_data):
        telephones_data = validated_data.pop('telephones')
        profil = Profil.objects.create(**validated_data)

        for tel in telephones_data:
            telephone_obj, _ = Telephone.objects.get_or_create(**tel)
            profil.telephones.add(telephone_obj)

        return profil

    def update(self, instance, validated_data):
        telephones_data = validated_data.pop('telephones', None)

        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()

        if telephones_data is not None:
            instance.telephones.clear()
            for tel in telephones_data:
                telephone_obj, _ = Telephone.objects.get_or_create(**tel)
                instance.telephones.add(telephone_obj)

        return instance


class TacheSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tache
        fields = ['id', 'titre_de_la_mission', 'contenu']


class ExperienceSerializer(serializers.ModelSerializer):
    taches = TacheSerializer(many=True, read_only=True)

    class Meta:
        model = Experience
        fields = ['id', 'titre', 'entreprise', 'date_debut', 'date_fin', 'lieu', 'taches']
