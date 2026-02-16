# import logging
# import os
# import uuid

# import firebase_admin
# from django.utils import timezone
# from firebase_admin import credentials, messaging
# from firebase_admin.exceptions import FirebaseError

# from config.settings.base import env
# from edu_platform.notification.models import (
#     Device,
#     Notification,
#     SubscriptionLog,
#     TopicSubscription,
# )

# # Configure logging
# logging.basicConfig(level=logging.DEBUG)
# logger = logging.getLogger(__name__)

# # Initialize Firebase Admin SDK
# BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# FIREBASE_ADMIN_SDK_CREDENTIALS_PATH = env("FIREBASE_ADMIN_SDK_CREDENTIALS_PATH")

# cred_path = os.path.join(BASE_DIR, FIREBASE_ADMIN_SDK_CREDENTIALS_PATH)
# cred = credentials.Certificate(cred_path)
# firebase_admin.initialize_app(cred)


# def send_firebase_notification_to_token(device, title, body):
#     try:
#         notification_id = str(uuid.uuid4())
#         if device.token:
#             message = messaging.Message(
#                 notification=messaging.Notification(
#                     title=title,
#                     body=body,
#                 ),
#                 token=device.token,
#                 data={"notification_id": notification_id},
#             )
#             response = messaging.send(message)
#             logger.info(message)

#         logger.info(f"Successfully sent message to token {device.token}: {response}")

#         # Save the notification in the database
#         Notification.objects.create(
#             notification_id=notification_id,
#             title=title,
#             description=body,
#             device=device,
#             created_at=timezone.now(),
#         )

#         return {
#             "message": "Notification sent to token!",
#             "notification_id": notification_id,
#         }
#     except FirebaseError as e:
#         logger.error(f"Failed to send message to token {device.token}: {e}")
#         return {"error": str(e)}


# def send_firebase_notification_to_topic(topic, title, body):
#     try:
#         # Get the topic object
#         if TopicSubscription.objects.filter(topic_id=topic).exists():
#             topic_obj = TopicSubscription.objects.filter(topic_id=topic).first()
#             notification_id = str(uuid.uuid4())
#             message = messaging.Message(
#                 notification=messaging.Notification(
#                     title=title,
#                     body=body,
#                 ),
#                 topic=topic,
#                 data={"notification_id": notification_id},
#             )
#             response = messaging.send(message)
#             # Save the notification in the database
#             Notification.objects.create(
#                 notification_id=notification_id,
#                 title=title,
#                 description=body,
#                 topic=topic_obj,
#                 created_at=timezone.now(),
#             )
#             logger.info(f"Successfully sent message to topic {topic}: {response}")
#             logger.info(message)

#             return {
#                 "message": "Notification sent to topic!",
#                 "notification_id": notification_id,
#             }
#         else:
#             logger.warning("Topic subscription not found!")
#     except FirebaseError as e:
#         logger.error(f"Failed to send message to topic {topic}: {e}")
#         return {"error": str(e)}


# def send_notification_to_user_or_group(
#     user_id=None, topic_id=None, title=None, body=None
# ):
#     if topic_id:
#         return send_firebase_notification_to_topic(topic_id, title, body)
#     elif user_id:
#         devices = Device.objects.filter(user_id=user_id)
#         print(devices)
#         for device in devices:
#             result = send_firebase_notification_to_token(device, title, body)
#             if "error" in result:
#                 return result
#         return {"message": "Notifications sent to all devices!"}
#     else:
#         raise ValueError("Either user_id or group_id must be provided")


# def subscription_log_by_user(topics, user):
#     logs = []
#     for topic_name in topics:
#         log_data = {"user": user, "topic": topic_name}
#         TopicSubscription.objects.create(topic_id=topic_name)
#         if not SubscriptionLog.objects.filter(user=user, topic=topic_name).exists():
#             logs.append(SubscriptionLog.objects.create(**log_data))

#     return logs


import logging
import os
import uuid

from django.utils import timezone
from django.conf import settings

from edu_platform.notification.models import (
    Device,
    Notification,
    SubscriptionLog,
    TopicSubscription,
)

# Configure logging
logging.basicConfig(level=logging.DEBUG)
logger = logging.getLogger(__name__)

# Try to initialize Firebase if credentials exist
firebase_app = None
try:
    import firebase_admin
    from firebase_admin import credentials, messaging
    from firebase_admin.exceptions import FirebaseError

    BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    FIREBASE_ADMIN_SDK_CREDENTIALS_PATH = os.environ.get(
        "FIREBASE_ADMIN_SDK_CREDENTIALS_PATH"
    )

    if FIREBASE_ADMIN_SDK_CREDENTIALS_PATH:
        cred_path = os.path.join(BASE_DIR, FIREBASE_ADMIN_SDK_CREDENTIALS_PATH)
        if os.path.isfile(cred_path):
            cred = credentials.Certificate(cred_path)
            firebase_app = firebase_admin.initialize_app(cred)
            logger.info("Firebase Admin initialized")
        else:
            logger.warning(f"Firebase credentials file not found at {cred_path}")
    else:
        logger.info("No Firebase credentials path provided, skipping Firebase init")

except ImportError:
    logger.info("firebase_admin not installed, skipping Firebase init")
except Exception as e:
    logger.error(f"Error initializing Firebase: {e}")


def send_firebase_notification_to_token(device, title, body):
    if not firebase_app:
        logger.warning("Firebase not initialized, skipping notification to token")
        return {"message": "Firebase not configured"}

    try:
        notification_id = str(uuid.uuid4())
        if device.token:
            message = messaging.Message(
                notification=messaging.Notification(title=title, body=body),
                token=device.token,
                data={"notification_id": notification_id},
            )
            response = messaging.send(message)
            logger.info(message)

            # Save the notification in the database
            Notification.objects.create(
                notification_id=notification_id,
                title=title,
                description=body,
                device=device,
                created_at=timezone.now(),
            )

            return {"message": "Notification sent to token!", "notification_id": notification_id}

    except FirebaseError as e:
        logger.error(f"Failed to send message to token {device.token}: {e}")
        return {"error": str(e)}


def send_firebase_notification_to_topic(topic, title, body):
    if not firebase_app:
        logger.warning("Firebase not initialized, skipping notification to topic")
        return {"message": "Firebase not configured"}

    try:
        if TopicSubscription.objects.filter(topic_id=topic).exists():
            topic_obj = TopicSubscription.objects.filter(topic_id=topic).first()
            notification_id = str(uuid.uuid4())
            message = messaging.Message(
                notification=messaging.Notification(title=title, body=body),
                topic=topic,
                data={"notification_id": notification_id},
            )
            response = messaging.send(message)

            # Save the notification in the database
            Notification.objects.create(
                notification_id=notification_id,
                title=title,
                description=body,
                topic=topic_obj,
                created_at=timezone.now(),
            )
            logger.info(f"Successfully sent message to topic {topic}: {response}")
            logger.info(message)

            return {"message": "Notification sent to topic!", "notification_id": notification_id}
        else:
            logger.warning("Topic subscription not found!")
    except FirebaseError as e:
        logger.error(f"Failed to send message to topic {topic}: {e}")
        return {"error": str(e)}


def send_notification_to_user_or_group(user_id=None, topic_id=None, title=None, body=None):
    if topic_id:
        return send_firebase_notification_to_topic(topic_id, title, body)
    elif user_id:
        devices = Device.objects.filter(user_id=user_id)
        for device in devices:
            result = send_firebase_notification_to_token(device, title, body)
            if "error" in result:
                return result
        return {"message": "Notifications sent to all devices!"}
    else:
        raise ValueError("Either user_id or topic_id must be provided")


def subscription_log_by_user(topics, user):
    logs = []
    for topic_name in topics:
        log_data = {"user": user, "topic": topic_name}
        TopicSubscription.objects.create(topic_id=topic_name)
        if not SubscriptionLog.objects.filter(user=user, topic=topic_name).exists():
            logs.append(SubscriptionLog.objects.create(**log_data))
    return logs
