from django.urls import path
from . import views

urlpatterns = [
    path('events/', views.event_list_create),
    path('events/<int:pk>/attendees/', views.attendees_list),
    path('events/<int:pk>/', views.delete_event),
    path('categories/', views.CategoryList.as_view()),
    path('attend/', views.attend_event),
    path('my-events/', views.my_events),
    path('like/', views.toggle_like),

]
