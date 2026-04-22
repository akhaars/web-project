from rest_framework import serializers
from .models import Event, Category, Attendance
from django.contrib.auth.models import User

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = '__all__'

class EventSerializer(serializers.ModelSerializer):
    creator = serializers.ReadOnlyField(source='creator.username')
    likes = serializers.SerializerMethodField()
    creator_username = serializers.CharField(source='creator.username', read_only=True)

    class Meta:
        model = Event
        fields = '__all__'

    def get_likes(self, obj):
        return obj.likes.count()

    def get_creator_username(self, obj):
        return obj.creator.username

class AttendanceSerializer(serializers.Serializer):
    event_id = serializers.IntegerField()
    user_id = serializers.IntegerField()

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username']


