from rest_framework import serializers
from django.contrib.auth.models import User
from .models import (UserProfile, Exam, Subject, Topic, ScheduleEntry,
                     Question, QuizAttempt, Note, ForumQuestion, ForumAnswer, PomodoroSession)

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "email"]

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    class Meta:
        model = User
        fields = ["username", "email", "password"]
    def create(self, validated_data):
        user = User(username=validated_data["username"], email=validated_data.get("email",""))
        user.set_password(validated_data["password"])
        user.save()
        UserProfile.objects.create(user=user)
        return user

class ExamSerializer(serializers.ModelSerializer):
    class Meta:
        model = Exam
        fields = "__all__"
        read_only_fields = ("user",)

class SubjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Subject
        fields = "__all__"

class TopicSerializer(serializers.ModelSerializer):
    class Meta:
        model = Topic
        fields = "__all__"

class ScheduleEntrySerializer(serializers.ModelSerializer):
    topic = TopicSerializer(read_only=True)
    class Meta:
        model = ScheduleEntry
        fields = "__all__"

class QuestionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Question
        fields = "__all__"

class QuizAttemptSerializer(serializers.ModelSerializer):
    class Meta:
        model = QuizAttempt
        fields = "__all__"

class NoteSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    class Meta:
        model = Note
        fields = "__all__"
        read_only_fields = ("user","upvotes","created_at")

class ForumQuestionSerializer(serializers.ModelSerializer):
    class Meta:
        model = ForumQuestion
        fields = "__all__"

class ForumAnswerSerializer(serializers.ModelSerializer):
    class Meta:
        model = ForumAnswer
        fields = "__all__"

class PomodoroSessionSerializer(serializers.ModelSerializer):
    class Meta:
        model = PomodoroSession
        fields = "__all__"
