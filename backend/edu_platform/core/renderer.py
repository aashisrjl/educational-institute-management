from rest_framework.renderers import JSONRenderer


class CustomRenderer(JSONRenderer):
    media_type = "application/json"

    def render(self, data, accepted_media_type=None, renderer_context=None):
        if "data" in data:
            data.update({"success": True})
        else:
            data.update({"success": False})
        return super().render(data, accepted_media_type, renderer_context)
