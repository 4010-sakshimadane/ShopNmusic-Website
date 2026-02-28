from django.db import models
from django.contrib.auth.models import User

class Product(models.Model):
    name = models.CharField(max_length=200)
    price = models.IntegerField()
    original_price = models.IntegerField()
    img = models.URLField()
    category = models.CharField(max_length=50)
    brand = models.CharField(max_length=50)
    rating = models.FloatField()
    reviews = models.IntegerField()
    in_stock = models.BooleanField(default=True)
    discount = models.IntegerField()
    fast_delivery = models.BooleanField(default=False)
    is_new = models.BooleanField(default=False)
    is_trending = models.BooleanField(default=False)

    def __str__(self):
        return self.name

class Profile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    mobile = models.CharField(max_length=15, blank=True)
    otp = models.CharField(max_length=6, blank=True)

    def __str__(self):
        return f"{self.user.username}'s profile"
