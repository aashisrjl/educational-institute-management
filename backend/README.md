# edu_platform Learning Backend

This is the backend for the edu_platform Learning Application.

[![Built with Cookiecutter Django](https://img.shields.io/badge/built%20with-Cookiecutter%20Django-ff69b4.svg?logo=cookiecutter)](https://github.com/cookiecutter/cookiecutter-django/)
[![Black code style](https://img.shields.io/badge/code%20style-black-000000.svg)](https://github.com/ambv/black)

## Settings

Moved to [settings](http://cookiecutter-django.readthedocs.io/en/latest/settings.html).

## Basic Commands

### Setting Up Your Users

-   To create a **normal user account**, just go to Sign Up and fill out the form. Once you submit it, you'll see a "Verify Your E-mail Address" page. Go to your console to see a simulated email verification message. Copy the link into your browser. Now the user's email should be verified and ready to go.

-   To create a **superuser account**, use this command:

        $ python manage.py createsuperuser

For convenience, you can keep your normal user logged in on Chrome and your superuser logged in on Firefox (or similar), so that you can see how the site behaves for both kinds of users.

### Type checks

Running type checks with mypy:

    $ mypy edu_platform

### Test coverage

To run the tests, check your test coverage, and generate an HTML coverage report:

    $ coverage run -m pytest
    $ coverage html
    $ open htmlcov/index.html

#### Running tests with pytest

    $ pytest

### Live reloading and Sass CSS compilation

Moved to [Live reloading and SASS compilation](https://cookiecutter-django.readthedocs.io/en/latest/developing-locally.html#sass-compilation-live-reloading).

### Celery

This app comes with Celery.

To run a celery worker:

``` bash
cd edu_platform
celery -A config.celery_app worker -l info
```

Please note: For Celery's import magic to work, it is important *where* the celery commands are run. If you are in the same folder with *manage.py*, you should be right.

To run [periodic tasks](https://docs.celeryq.dev/en/stable/userguide/periodic-tasks.html), you'll need to start the celery beat scheduler service. You can start it as a standalone process:

``` bash
cd edu_platform
celery -A config.celery_app beat
```

or you can embed the beat service inside a worker with the `-B` option (not recommended for production use):

``` bash
cd edu_platform
celery -A config.celery_app worker -B -l info
```

### Sentry

Sentry is an error logging aggregator service. You can sign up for a free account at <https://sentry.io/signup/?code=cookiecutter> or download and host it yourself.
The system is set up with reasonable defaults, including 404 logging and integration with the WSGI application.

You must set the DSN url in production.

## Deployment

The following details how to deploy this application.

### Docker

See detailed [cookiecutter-django Docker documentation](http://cookiecutter-django.readthedocs.io/en/latest/deployment-with-docker.html).


Added by deepak

Run all services to run apps locally
docker-compose -f local.yml up -d

adminer: localhost:20509
we can login using username and password: saral

To run migrations
docker-compose -f local.yml exec django python manage.py migrate

Create a superuser if not available yet
docker-compose -f local.yml exec django python manage.py createsuperuser

Populate roles if already not exist
docker-compose -f local.yml exec django python manage.py populate_roles

Create one admin user account if not available already
docker-compose -f local.yml exec django python manage.py shell
`
from edu_platform.users.models import User, Role
role = Role.objects.get(code='super_admin')
user = User.objects.create_user(email='admin@saral.com', password='your_password', role=role, is_staff=True, is_superuser=True, email_verified=True, is_active=True)
print(f"Created admin user: {user.email}")
exit()
`

Populate fixtures if already not available [Seems issue. Might need to populate manually]
docker-compose -f local.yml exec django python manage.py loaddata fixtures/services.json
docker-compose -f local.yml exec django python manage.py loaddata fixtures/courses.json
docker-compose -f local.yml exec django python manage.py loaddata fixtures/aboutuscontent.json
docker-compose -f local.yml exec django python manage.py loaddata fixtures/contactus.json
docker-compose -f local.yml exec django python manage.py loaddata fixtures/maplocation.json
docker-compose -f local.yml exec django python manage.py loaddata fixtures/subject.json

