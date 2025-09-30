from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.response import Response
from django.contrib.auth.models import User
from .models import Exam, Subject, Topic, ScheduleEntry, Question, QuizAttempt, Note, ForumQuestion, ForumAnswer, PomodoroSession
from .serializers import (
    UserSerializer, RegisterSerializer, ExamSerializer, SubjectSerializer,
    TopicSerializer, ScheduleEntrySerializer, QuestionSerializer, QuizAttemptSerializer,
    NoteSerializer, ForumQuestionSerializer, ForumAnswerSerializer, PomodoroSessionSerializer,
)
from rest_framework.permissions import IsAuthenticated
from rest_framework_simplejwt.views import TokenObtainPairView

class RegisterView(viewsets.GenericViewSet):
    serializer_class = RegisterSerializer
    @action(detail=False, methods=["post"], permission_classes=[])
    def register(self, request):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        return Response(UserSerializer(user).data)

class ExamViewSet(viewsets.ModelViewSet):
    serializer_class = ExamSerializer
    permission_classes = [IsAuthenticated]
    def get_queryset(self):
        return Exam.objects.filter(user=self.request.user)
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
        # Optional: generate schedule entries here / or via separate endpoint

class SubjectViewSet(viewsets.ModelViewSet):
    serializer_class = SubjectSerializer
    permission_classes = [IsAuthenticated]
    def get_queryset(self):
        return Subject.objects.filter(exam__user=self.request.user)

class TopicViewSet(viewsets.ModelViewSet):
    serializer_class = TopicSerializer
    permission_classes = [IsAuthenticated]
    def get_queryset(self):
        return Topic.objects.filter(subject__exam__user=self.request.user)

class ScheduleEntryViewSet(viewsets.ModelViewSet):
    serializer_class = ScheduleEntrySerializer
    permission_classes = [IsAuthenticated]
    def get_queryset(self):
        return ScheduleEntry.objects.filter(user=self.request.user)
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class QuestionViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = QuestionSerializer
    permission_classes = [IsAuthenticated]
    def get_queryset(self):
        return Question.objects.filter(subject__exam__user=self.request.user)

class QuizAPIView(viewsets.GenericViewSet):
    permission_classes = [IsAuthenticated]
    serializer_class = QuizAttemptSerializer

    @action(detail=False, methods=["get"])
    def get_quiz(self, request):
        topic_id = request.query_params.get("topic")
        if not topic_id:
            return Response({"detail":"topic param required"}, status=status.HTTP_400_BAD_REQUEST)
        qs = Question.objects.filter(topic_id=topic_id)
        # simple random selection
        qs = qs.order_by("?")[:10]
        serializer = QuestionSerializer(qs, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=["post"])
    def submit(self, request):
        user = request.user
        topic_id = request.data.get("topic")
        answers = request.data.get("answers", {})  # {question_id: "A", ...}
        score = 0
        results = {}
        total = 0
        for qid, ans in answers.items():
            try:
                q = Question.objects.get(id=qid)
            except Question.DoesNotExist:
                continue
            total += 1
            correct = q.correct_option
            ok = (str(ans).upper() == (correct or "").upper())
            if ok:
                score += 1
            results[qid] = {"correct_option": correct, "given": ans, "ok": ok, "explanation": q.explanation}
        final_score = (score/total*100) if total else 0
        attempt = QuizAttempt.objects.create(user=user, topic_id=topic_id, score=final_score, data=results)
        return Response(QuizAttemptSerializer(attempt).data)

class NoteViewSet(viewsets.ModelViewSet):
    serializer_class = NoteSerializer
    permission_classes = [IsAuthenticated]
    def get_queryset(self):
        return Note.objects.all().order_by("-upvotes","-created_at")

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    @action(detail=True, methods=["post"])
    def upvote(self, request, pk=None):
        note = self.get_object()
        note.upvotes += 1
        note.save()
        return Response({"upvotes": note.upvotes})

class ForumQuestionViewSet(viewsets.ModelViewSet):
    serializer_class = ForumQuestionSerializer
    permission_classes = [IsAuthenticated]
    def get_queryset(self):
        return ForumQuestion.objects.all().order_by("-urgent","-created_at")

class ForumAnswerViewSet(viewsets.ModelViewSet):
    serializer_class = ForumAnswerSerializer
    permission_classes = [IsAuthenticated]
    def get_queryset(self):
        return ForumAnswer.objects.all().order_by("-upvotes","-created_at")

class PomodoroViewSet(viewsets.ModelViewSet):
    serializer_class = PomodoroSessionSerializer
    permission_classes = [IsAuthenticated]
    def get_queryset(self):
        return PomodoroSession.objects.filter(user=self.request.user).order_by("-start_time")
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
