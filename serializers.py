from django.contrib.auth.models import User
from rest_framework import serializers
from .models import Profile

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "email", "first_name", "last_name"]

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    full_name = serializers.CharField(write_only=True, required=False)
    mobile = serializers.CharField(write_only=True, required=False)

    class Meta:
        model = User
        fields = ["email", "password", "full_name", "mobile"]

    def validate_email(self, value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("User with this email already exists.")
        return value

    def create(self, validated_data):
        mobile = validated_data.pop("mobile", "")
        full_name = validated_data.pop("full_name", "")
        first_name, last_name = "", ""
        if full_name:
            names = full_name.split(" ", 1)
            first_name = names[0]
            if len(names) > 1:
                last_name = names[1]
        user = User.objects.create_user(
            username=validated_data["email"],
            email=validated_data["email"],
            password=validated_data["password"],
            first_name=first_name,
            last_name=last_name,
        )
        Profile.objects.create(user=user, mobile=mobile)
        return user
