from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from .models import Profil
from .serializers import ProfilSerializer
from rest_framework import status
from .models import Experience
from .serializers import ExperienceSerializer


class ProfilAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        profil = Profil.objects.first()
        if not profil:
            return Response({"message": "Aucun profil trouvé"}, status=404)

        serializer = ProfilSerializer(profil)
        return Response(serializer.data)

    def post(self, request):
        if Profil.objects.exists():
            return Response(
                {"error": "Un seul profil est autorisé"},
                status=status.HTTP_400_BAD_REQUEST
            )

        serializer = ProfilSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)

        return Response(serializer.errors, status=400)

    def put(self, request):
        profil = Profil.objects.first()
        if not profil:
            return Response({"error": "Profil non trouvé"}, status=404)

        serializer = ProfilSerializer(profil, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(serializer.errors, status=400)
    
    




class ExperienceAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        experiences = Experience.objects.prefetch_related('taches').all()
        serializer = ExperienceSerializer(experiences, many=True)
        return Response(serializer.data)
