# SOLID Principles

SOLID is a set of five object-oriented design principles that help make software easier to understand, extend, and maintain.

## The five principles

| Principle | Definition |
| --- | --- |
| **S — Single Responsibility Principle** | A class should have one responsibility and one main reason to change. |
| **O — Open/Closed Principle** | Software entities should be open for extension but closed for modification: add new behavior without repeatedly changing stable code. |
| **L — Liskov Substitution Principle** | An implementation of an abstraction should be usable wherever that abstraction is expected, without breaking the program's behavior. |
| **I — Interface Segregation Principle** | Keep interfaces small and focused so clients do not depend on methods they do not use. |
| **D — Dependency Inversion Principle** | High-level policy should depend on abstractions, not concrete details; both should depend on abstractions. |

## Principle-by-principle code examples

### S — Single Responsibility Principle

A class should have only one responsibility and one reason to change.

```python
class Invoice:
    def calculate_total(self) -> float:
        return 100.00


class InvoicePrinter:
    def print_invoice(self, invoice: Invoice) -> None:
        print(f"Total: ${invoice.calculate_total():.2f}")
```

`Invoice` calculates invoice data, while `InvoicePrinter` is responsible only for printing.

### O — Open/Closed Principle

A module should be open for extension and closed for modification. Add new behavior through a new implementation instead of changing existing code.

```python
from typing import Protocol


class Discount(Protocol):
    def apply(self, amount: float) -> float: ...


class RegularDiscount:
    def apply(self, amount: float) -> float:
        return amount


class FestivalDiscount:
    def apply(self, amount: float) -> float:
        return amount * 0.9


def calculate_price(amount: float, discount: Discount) -> float:
    return discount.apply(amount)
```

### L — Liskov Substitution Principle

A derived implementation must remain substitutable for its base abstraction without violating the abstraction's behavior.

```python
class Shape:
    def area(self) -> float:
        raise NotImplementedError


class Rectangle(Shape):
    def __init__(self, width: float, height: float) -> None:
        self.width = width
        self.height = height

    def area(self) -> float:
        return self.width * self.height


class Circle(Shape):
    def __init__(self, radius: float) -> None:
        self.radius = radius

    def area(self) -> float:
        return 3.14 * self.radius * self.radius


def print_area(shape: Shape) -> None:
    print(shape.area())
```

`Rectangle` and `Circle` can be passed to `print_area()` wherever a `Shape` is expected.

### I — Interface Segregation Principle

Clients should not be required to implement methods they do not use.

```python
from typing import Protocol


class Printable(Protocol):
    def print_document(self) -> None: ...


class Scannable(Protocol):
    def scan_document(self) -> None: ...


class Printer:
    def print_document(self) -> None:
        print("Printing...")


class Scanner:
    def scan_document(self) -> None:
        print("Scanning...")
```

Separate protocols prevent a printer-only client from depending on scanning behavior.

### D — Dependency Inversion Principle

High-level modules should depend on abstractions rather than low-level implementations.

```python
from typing import Protocol


class MessageSender(Protocol):
    def send(self, message: str) -> None: ...


class EmailSender:
    def send(self, message: str) -> None:
        print(f"Email: {message}")


class SmsSender:
    def send(self, message: str) -> None:
        print(f"SMS: {message}")


class NotificationService:
    def __init__(self, sender: MessageSender) -> None:
        self.sender = sender

    def notify(self, message: str) -> None:
        self.sender.send(message)


NotificationService(EmailSender()).notify("Welcome")
NotificationService(SmsSender()).notify("Welcome")
```

## Diagram

```mermaid
flowchart TD
    SOLID["SOLID principles"] --> S["S — Single Responsibility"]
    SOLID --> O["O — Open/Closed"]
    SOLID --> L["L — Liskov Substitution"]
    SOLID --> I["I — Interface Segregation"]
    SOLID --> D["D — Dependency Inversion"]

    S --> S1["One focused responsibility"]
    O --> O1["Extend behavior safely"]
    L --> L1["Implementations honor the contract"]
    I --> I1["Small, focused abstractions"]
    D --> D1["Depend on abstractions"]

    S1 --> M["Maintainable, flexible software"]
    O1 --> M
    L1 --> M
    I1 --> M
    D1 --> M
```

## Small example

This Python example separates receipt formatting from payment processing. The processor uses a small payment abstraction, so new payment methods can be added without changing the processor.

```python
from typing import Protocol


class PaymentMethod(Protocol):
    def pay(self, amount: float) -> None: ...


class CardPayment:
    def pay(self, amount: float) -> None:
        print(f"Charged ${amount:.2f} to card")


class WalletPayment:
    def pay(self, amount: float) -> None:
        print(f"Paid ${amount:.2f} from wallet")


class Receipt:
    def format(self, amount: float) -> str:
        return f"Payment complete: ${amount:.2f}"


class Checkout:
    def __init__(self, payment: PaymentMethod):
        self.payment = payment

    def complete(self, amount: float) -> str:
        self.payment.pay(amount)
        return Receipt().format(amount)


print(Checkout(CardPayment()).complete(25.00))
```

In this example, `Receipt` has a focused responsibility (**SRP**), `Checkout` accepts different payment implementations (**OCP**), each implementation honors the `PaymentMethod` contract (**LSP**), the protocol contains only the needed operation (**ISP**), and `Checkout` depends on that abstraction rather than a specific payment class (**DIP**).
