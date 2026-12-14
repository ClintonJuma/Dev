import os
from rest_framework import serializers
from .models import Project, Education, Certification, ContactMessage


PORTFOLIO_ASSET_BASE_URL = "https://clinton-juma.vercel.app"


def portfolio_asset_url(file_field):
    """Serve portfolio media from the files committed in the frontend's public folder."""
    name = getattr(file_field, "name", "") or ""
    if not name:
        return None
    if name.startswith(("http://", "https://")):
        return name
    filename = os.path.basename(name.replace("\\", "/"))
    return f"{PORTFOLIO_ASSET_BASE_URL}/{filename}"


class ProjectSerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()

    class Meta:
        model = Project
        fields = "__all__"

    def get_image(self, obj):
        return portfolio_asset_url(obj.image)


class EducationSerializer(serializers.ModelSerializer):
    document = serializers.SerializerMethodField()

    class Meta:
        model = Education
        fields = "__all__"

    def get_document(self, obj):
        return portfolio_asset_url(obj.document)


class CertificationSerializer(serializers.ModelSerializer):
    certificate = serializers.SerializerMethodField()

    class Meta:
        model = Certification
        fields = "__all__"

    def get_certificate(self, obj):
        return portfolio_asset_url(obj.certificate)


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ["name", "email", "message"]
