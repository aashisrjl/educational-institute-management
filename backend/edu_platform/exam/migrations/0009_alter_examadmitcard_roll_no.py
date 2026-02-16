from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('exam', '0008_examrequest_is_active'),
    ]

    operations = [
        migrations.AlterField(
            model_name='examadmitcard',
            name='roll_no',
            field=models.CharField(max_length=50, unique=True),
        ),
    ]
