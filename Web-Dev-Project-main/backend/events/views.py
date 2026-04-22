from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from .models import Event, Category, Attendance
from .serializers import EventSerializer, CategorySerializer
from django.utils.timezone import now
from rest_framework.views import APIView


@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def event_list_create(request):
    if request.method == 'GET':
        upcoming = request.query_params.get('upcoming')
        events = Event.objects.all()
        if upcoming == 'true':
            events = events.filter(date__gt=now())
        serializer = EventSerializer(events, many=True)
        return Response(serializer.data)
    elif request.method == 'POST':
        data = request.data.copy()
        data['creator'] = request.user.id
        serializer = EventSerializer(data=data)
        if serializer.is_valid():
            serializer.save(creator=request.user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_event(request, pk):
    try:
        event = Event.objects.get(pk=pk)
        if event.creator != request.user:
            return Response({'error': 'Permission denied'}, status=status.HTTP_403_FORBIDDEN)
        event.delete()
        return Response({'message': 'Event deleted'})
    except Event.DoesNotExist:
        return Response({'error': 'Not found'}, status=404)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def my_events(request):
    created = Event.objects.filter(creator=request.user)
    attending_ids = Attendance.objects.filter(user=request.user).values_list('event_id', flat=True)
    attending = Event.objects.filter(id__in=attending_ids)
    combined = created | attending
    serializer = EventSerializer(combined.distinct(), many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def attendees_list(request, pk):
    try:
        event = Event.objects.get(pk=pk)
        attendees = Attendance.objects.filter(event=event).select_related('user')
        usernames = [a.user.username for a in attendees]
        return Response({'attendees': usernames})
    except Event.DoesNotExist:
        return Response({'error': 'Not found'}, status=404)


class CategoryList(APIView):
    def get(self, request):
        categories = Category.objects.all()
        return Response(CategorySerializer(categories, many=True).data)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def attend_event(request):
    user = request.user
    event_id = request.data.get('event_id')
    try:
        event = Event.objects.get(id=event_id)
        Attendance.objects.get_or_create(user=user, event=event)
        return Response({'message': 'Registered successfully'})
    except:
        return Response({'error': 'Already registered or event not found'}, status=400)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def toggle_like(request):
    event_id = request.data.get('event_id')
    try:
        event = Event.objects.get(id=event_id)
        user = request.user
        if user in event.likes.all():
            event.likes.remove(user)
            return Response({'message': 'Unliked'})
        else:
            event.likes.add(user)
            return Response({'message': 'Liked'})
    except Event.DoesNotExist:
        return Response({'error': 'Event not found'}, status=404)
