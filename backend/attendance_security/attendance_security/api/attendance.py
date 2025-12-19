import frappe
from frappe.utils import now, today

@frappe.whitelist(allow_guest=False)
def mark_attendance(work_mode):
    frappe.get_doc({
        "doctype": "Employee Attendance",
        "employee": frappe.session.user,
        "date": today(),
        "check_in": now(),
        "work_mode": work_mode
    }).insert(ignore_permissions=True)

    return {"message": "Attendance marked"}


@frappe.whitelist(allow_guest=False)
def laptop_log(action, serial_no, reason, condition, remarks=None):
    frappe.get_doc({
        "doctype": "Laptop Log",
        "employee": frappe.session.user,
        "action": action,
        "laptop_serial_no": serial_no,
        "reason": reason,
        "condition": condition,
        "remarks": remarks,
        "date_time": now()
    }).insert(ignore_permissions=True)

    return {"message": "Laptop log created"}
