# Design Patterns

Design patterns are reusable approaches to common software design problems. They provide a shared way to organize code, making it easier to understand and maintain. They are templates, not ready-made code to copy; adapt them to the needs of the application.

## Three design patterns

### Factory

Creates objects through a common method, hiding the details of which concrete class is instantiated. This keeps object-creation decisions in one place.

**Example:** A notification factory creates an email or SMS notification based on the requested type.

```python
class EmailNotification:
    def send(self, message: str) -> None:
        print(f"Email: {message}")


class SMSNotification:
    def send(self, message: str) -> None:
        print(f"SMS: {message}")


def create_notification(kind: str):
    if kind == "email":
        return EmailNotification()
    if kind == "sms":
        return SMSNotification()
    raise ValueError(f"Unknown notification type: {kind}")


create_notification("email").send("Hello!")
```

### Observer

Defines a one-to-many relationship: when one object (the subject) changes or publishes an event, its subscribers (observers) are notified automatically. This is useful when several parts of an application need to react to the same event.

**Example:** A news service notifies its subscribers whenever a new article is published.

```python
class NewsService:
    def __init__(self) -> None:
        self.subscribers = []

    def subscribe(self, callback) -> None:
        self.subscribers.append(callback)

    def publish(self, article: str) -> None:
        for callback in self.subscribers:
            callback(article)


news = NewsService()
news.subscribe(lambda article: print(f"New article: {article}"))
news.publish("Design Patterns")
```

### Strategy

Encapsulates interchangeable algorithms behind a shared interface, so the algorithm can be selected or changed independently of the code that uses it. This avoids large conditional blocks for choosing behavior.

**Example:** A checkout service uses different strategies for credit-card, wallet, or bank-transfer payments.

```python
class CardPayment:
    def pay(self, amount: float) -> None:
        print(f"Paid ${amount:.2f} by card")


class WalletPayment:
    def pay(self, amount: float) -> None:
        print(f"Paid ${amount:.2f} by wallet")


class Checkout:
    def __init__(self, payment_method) -> None:
        self.payment_method = payment_method

    def complete(self, amount: float) -> None:
        self.payment_method.pay(amount)


Checkout(CardPayment()).complete(25.00)
```
