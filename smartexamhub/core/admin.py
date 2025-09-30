from django.contrib import admin
from .models import UserProfile, Exam, Subject, Topic, ScheduleEntry, Question, QuizAttempt, Note, ForumQuestion, ForumAnswer, PomodoroSession

admin.site.register(UserProfile)
admin.site.register(Exam)
admin.site.register(Subject)
admin.site.register(Topic)
admin.site.register(ScheduleEntry)
admin.site.register(Question)
admin.site.register(QuizAttempt)
admin.site.register(Note)
admin.site.register(ForumQuestion)
admin.site.register(ForumAnswer)
admin.site.register(PomodoroSession)
