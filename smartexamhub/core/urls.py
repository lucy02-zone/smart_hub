from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (RegisterView, ExamViewSet, SubjectViewSet, TopicViewSet,
                    ScheduleEntryViewSet, QuestionViewSet, QuizAPIView,
                    NoteViewSet, ForumQuestionViewSet, ForumAnswerViewSet, PomodoroViewSet)
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

router = DefaultRouter()
router.register(r"register", RegisterView, basename="register")
router.register(r"exams", ExamViewSet, basename="exams")
router.register(r"subjects", SubjectViewSet, basename="subjects")
router.register(r"topics", TopicViewSet, basename="topics")
router.register(r"schedule", ScheduleEntryViewSet, basename="schedule")
router.register(r"questions", QuestionViewSet, basename="questions")
router.register(r"quiz", QuizAPIView, basename="quiz")
router.register(r"notes", NoteViewSet, basename="notes")
router.register(r"forum/questions", ForumQuestionViewSet, basename="forum-questions")
router.register(r"forum/answers", ForumAnswerViewSet, basename="forum-answers")
router.register(r"pomodoro", PomodoroViewSet, basename="pomodoro")

urlpatterns = [
    path("", include(router.urls)),
    path("token/", TokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("token/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
]
