from django.db.models import Case, When, IntegerField
from django.http import HttpResponse
from django.utils.html import escape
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
        contact_message = serializer.save()

        # Escape all visitor-controlled values before embedding them in HTML email.
        safe_name = escape(contact_message.name)
        safe_email = escape(contact_message.email)
        safe_message = escape(contact_message.message).replace("\n", "<br>")
        subject_name = " ".join(contact_message.name.splitlines())[:100]

        try:
            response = requests.post(
                "https://api.resend.com/emails",
                headers={
                    "Authorization": f"Bearer {settings.RESEND_API_KEY}",
                    "Content-Type": "application/json",
                },
                json={
                    "from": "Portfolio <onboarding@resend.dev>",
                    "to": ["clintonjuma4400@gmail.com"],
                    "subject": f"New Portfolio Message from {subject_name}",
                    "html": f"""
                        <h2>New message from your portfolio</h2>
                        <p><strong>Name:</strong> {safe_name}</p>
                        <p><strong>Email:</strong> {safe_email}</p>
                        <p><strong>Message:</strong></p>
                        <p>{safe_message}</p>
                    """,
                },
                timeout=15,
            )
            if response.status_code >= 400:
                print("Resend email error:", response.text)
        except requests.RequestException as error:
            # Keep the saved contact message even if the email provider is unavailable.
            print("Resend request failed:", str(error))


def home(request):
    return HttpResponse("Welcome to my Portfolio Backend!")
