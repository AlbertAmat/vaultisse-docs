# Lending & returns

![The Loans page](/screenshots/loans.png)

Vaultisse tracks lending at the level of a single physical **copy**, not the book title — so you always know exactly which copy a customer has.

## Lending a copy

![A book's copies, with Lend and Return buttons](/screenshots/book-stocks-lend.png)

On the book's page, every **available** copy in the Stocks table has a **Lend** button.

1. Click **Lend** on the copy you're handing out.
2. Pick the borrower under **Lent to** (start typing to search). If the copy has no location yet, choose one too.
3. Click **Lend**.

![The Lend dialog, with a borrower picked](/screenshots/lend-dialog.png)

A copy that is out shows **Lent to** followed by the borrower's name, and a **Return** button that brings it back in one click. The buttons appear for people who can edit the catalog, in libraries with **Leasing** turned on.

You can also [lend from the Loans page](#lending-from-the-loans-page), from a [customer's row or by scanning their library card](./customers-and-groups#library-cards), or by editing the copy and setting its status to **On loan** (called *Booked* in earlier versions).

While a copy is on loan, it shows up:

- On the book's own page, in its status.
- On the customer's expanded row, in their list of borrowed books.
- In the **Books on loan** total on the [Dashboard](./dashboard).

## Lending from the Loans page {#lending-from-the-loans-page}

To hand out books without opening each one, click **Loan a book** on the **Loans** page.

1. Under **Select a customer or scan their card**, type a name or scan the customer's [library card](./customers-and-groups#library-cards).
2. Under **Search a book or scan its label**, search by title, ISBN or stock code, or scan the label. Only available copies are listed.
3. Add as many copies as you need. Each one joins a list, where you can remove it again.
4. Click **Lend**.

If the server refuses a copy, it stays in the list so you can see which one it was. This dialog lends to customers; to lend to a vault member, use the **Lend** button on the book's page.

## Lending to a vault member

A copy can also be lent to a **vault member** — someone in a shared library with the Borrower, Normal or Admin role — instead of a customer. Click **Lend** on the copy and pick the person under **Lent to**: the list shows your customers and your eligible members together. The member then sees it under **My loans**. See [Sharing a library & roles](./sharing-and-roles#lending-a-book-to-a-vault-member).

## Returning books

When a copy comes back, use the **Return books** button — available on the [Dashboard](./dashboard), the [Customers](./customers-and-groups) page, and the Loans page itself.

![The Return books dialog, scanning or typing a stock code](/screenshots/return-books-dialog.png)

1. Click **Return books** to open the dialog.
2. For each returning copy, **scan its barcode label** with your camera or **type its stock code**.
3. As each code is recognized, its book cover and title appear in the list so you can confirm you're returning the right copy.
4. You can queue up **multiple copies** before submitting — handy when several books come back at once.
5. Click **Return** to mark them all as available again.

Once returned, a copy's status changes back to **Available** and it's freed up to be lent out again.

## The Loans view

The **Loans** page gives you a single list of every copy currently on loan — its book, who has it, their group, and the date it was loaned out.

- Filter by **Group** to see only what one class/department has out, or by a **From**/**To** date range to see loans from a particular period.
- Click **Return** on any row to bring that single copy back — no need to know its stock code.

It's the fastest way to answer "what's out right now, and to whom" without going through each customer individually.

## Exporting a loan report

Click **Generate report** in the top-right corner of the Loans page to export an Excel (.xlsx) file of loan history — including copies that have already been returned, not just what's currently out.

![The Loan report dialog](/screenshots/loan-report-dialog.png)

1. Pick a **From** and **To** date — required, since the report always covers a date range.
2. Optionally narrow it down to one **Group** or **Customer**.
3. Click **Generate report** to download the file.

Each row lists the book, stock code, customer, group, the date it was loaned, and either its return date or **Still on loan**.
