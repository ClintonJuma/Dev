from django.db.models import Case, When, IntegerField
from django.http import HttpResponse
from rest_framework import generics
import requests
from django.conf import settings

from .models import Project, Education, Certification, ContactMessage

from .serializers import (
    ProjectSerializer,
    EducationSerializer,
    CertificationSerializer,
    ContactMessageSerializer,
)


class ProjectListAPIView(generics.ListAPIView):
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer


class EducationListAPIView(generics.ListAPIView):
    queryset = Education.objects.all()
    serializer_class = EducationSerializer


class CertificationListAPIView(generics.ListAPIView):
    # Prioritize credentials most relevant to IT support and ICT support roles.
    queryset = Certification.objects.annotate(
        priority=Case(
            When(id=8, then=0),  # Google IT Support Professional Certificate
            When(id=2, then=1),  # IBM Technical Support Certificate
            When(id=6, then=2),  # Cisco Network Support and Security
            When(id=7, then=3),  # Cisco Computer Hardware Basics
            When(id=5, then=4),  # KASNEB CISSE Foundation
            When(id=4, then=5),  # Full Stack Development
            When(id=1, then=6),  # Google Data Analytics
            When(id=3, then=7),  # Data Science with Python
            default=8,
            output_field=IntegerField(),
        )
    ).order_by("priority", "id")
    serializer_class = CertificationSerializer


class ContactMessageCreateAPIView(generics.CreateAPIView):
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer

    def perform_create(self, serializer):

        # Save the message to the database
        contact_message = serializer.save()

        # Send the message through Resend
        response = requests.post(
            "https://api.resend.com/emails",
            headers={
                "Authorization": f"Bearer {settings.RESEND_API_KEY}",
                "Content-Type": "application/json",
            },
            json={
                "from": "Portfolio <onboarding@resend.dev>",
                "to": ["clintonjuma4400@gmail.com"],
                "subject": f"New Portfolio Message from {contact_message.name}",
                "html": f"""
                    <h2>New message from your portfolio</h2>

                    <p><strong>Name:</strong> {contact_message.name}</p>

                    <p><strong>Email:</strong> {contact_message.email}</p>

                    <p><strong>Message:</strong></p>

                    <p>{contact_message.message}</p>
                """,
            },
        )

        # Show an error in the Django terminal if Resend rejects the email
        if response.status_code >= 400:
            print("Resend email error:", response.text)


def home(request):
    return HttpResponse("Welcome to my Portfolio Backend!")
