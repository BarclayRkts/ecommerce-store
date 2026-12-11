from rest_framework.exceptions import ValidationError
from rest_framework.pagination import PageNumberPagination


class ProductPagination(PageNumberPagination):
    page_size = 5
    page_size_query_param = "page_size"
    max_page_size = 50

    def paginate_queryset(self, queryset, request, view=None):
        requested_size = request.query_params.get(self.page_size_query_param)
        if requested_size == "all":
            self.page_size = max(queryset.count(), 1)
        elif requested_size is not None:
            if not requested_size.isdecimal() or not 1 <= int(requested_size) <= self.max_page_size:
                raise ValidationError({"page_size": "Use a number from 1 to 50, or 'all'."})
        return super().paginate_queryset(queryset, request, view)
