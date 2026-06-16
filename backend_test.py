#!/usr/bin/env python3
"""
EquipRunner Backend API Test Suite
Tests all endpoints: catalog, auth, cart, orders
"""
import requests
import sys
import uuid
from typing import Dict, Any

# Backend URL from frontend/.env
BASE_URL = "https://cart-delivery-5.preview.emergentagent.com/api"

# Test state
test_token = None
test_user_email = None
test_results = []


class TestResult:
    def __init__(self):
        self.passed = 0
        self.failed = 0
        self.errors = []

    def add_pass(self, test_name: str):
        self.passed += 1
        print(f"✅ PASS: {test_name}")

    def add_fail(self, test_name: str, reason: str):
        self.failed += 1
        error_msg = f"❌ FAIL: {test_name}\n   Reason: {reason}"
        self.errors.append(error_msg)
        print(error_msg)

    def summary(self):
        print("\n" + "="*80)
        print(f"TEST SUMMARY: {self.passed} passed, {self.failed} failed")
        print("="*80)
        if self.errors:
            print("\nFAILED TESTS:")
            for err in self.errors:
                print(err)
        return self.failed == 0


result = TestResult()


def test_catalog_categories():
    """Test GET /api/categories - expect 10 categories with id, name, img"""
    try:
        resp = requests.get(f"{BASE_URL}/categories", timeout=10)
        if resp.status_code != 200:
            result.add_fail("GET /categories", f"Status {resp.status_code}, expected 200")
            return
        
        data = resp.json()
        if not isinstance(data, list):
            result.add_fail("GET /categories", f"Expected list, got {type(data)}")
            return
        
        if len(data) != 10:
            result.add_fail("GET /categories", f"Expected 10 categories, got {len(data)}")
            return
        
        # Check first category has required fields
        cat = data[0]
        if not all(k in cat for k in ['id', 'name', 'img']):
            result.add_fail("GET /categories", f"Missing required fields in category: {cat}")
            return
        
        result.add_pass("GET /categories - returns 10 categories with id, name, img")
    except Exception as e:
        result.add_fail("GET /categories", str(e))


def test_catalog_stores():
    """Test GET /api/stores - expect 10 stores, verify homedepot with deliveryFee=0"""
    try:
        resp = requests.get(f"{BASE_URL}/stores", timeout=10)
        if resp.status_code != 200:
            result.add_fail("GET /stores", f"Status {resp.status_code}, expected 200")
            return
        
        data = resp.json()
        if len(data) != 10:
            result.add_fail("GET /stores", f"Expected 10 stores, got {len(data)}")
            return
        
        # Find homedepot
        homedepot = next((s for s in data if s['id'] == 'homedepot'), None)
        if not homedepot:
            result.add_fail("GET /stores", "homedepot store not found")
            return
        
        if homedepot.get('deliveryFee') != 0:
            result.add_fail("GET /stores", f"homedepot deliveryFee={homedepot.get('deliveryFee')}, expected 0")
            return
        
        result.add_pass("GET /stores - returns 10 stores, homedepot has deliveryFee=0")
    except Exception as e:
        result.add_fail("GET /stores", str(e))


def test_catalog_store_by_id():
    """Test GET /api/stores/homedepot - returns single store"""
    try:
        resp = requests.get(f"{BASE_URL}/stores/homedepot", timeout=10)
        if resp.status_code != 200:
            result.add_fail("GET /stores/homedepot", f"Status {resp.status_code}, expected 200")
            return
        
        data = resp.json()
        if data.get('id') != 'homedepot':
            result.add_fail("GET /stores/homedepot", f"Expected id=homedepot, got {data.get('id')}")
            return
        
        result.add_pass("GET /stores/homedepot - returns single store")
    except Exception as e:
        result.add_fail("GET /stores/homedepot", str(e))


def test_catalog_store_not_found():
    """Test GET /api/stores/nonexistent - expect 404"""
    try:
        resp = requests.get(f"{BASE_URL}/stores/nonexistent", timeout=10)
        if resp.status_code != 404:
            result.add_fail("GET /stores/nonexistent", f"Status {resp.status_code}, expected 404")
            return
        
        result.add_pass("GET /stores/nonexistent - returns 404")
    except Exception as e:
        result.add_fail("GET /stores/nonexistent", str(e))


def test_catalog_products_by_store():
    """Test GET /api/products?storeId=homedepot - returns 42 products"""
    try:
        resp = requests.get(f"{BASE_URL}/products", params={"storeId": "homedepot"}, timeout=10)
        if resp.status_code != 200:
            result.add_fail("GET /products?storeId=homedepot", f"Status {resp.status_code}, expected 200")
            return
        
        data = resp.json()
        if len(data) != 42:
            result.add_fail("GET /products?storeId=homedepot", f"Expected 42 products, got {len(data)}")
            return
        
        result.add_pass("GET /products?storeId=homedepot - returns 42 products")
    except Exception as e:
        result.add_fail("GET /products?storeId=homedepot", str(e))


def test_catalog_products_by_category():
    """Test GET /api/products?storeId=homedepot&categoryId=power - returns 6 power tools"""
    try:
        resp = requests.get(f"{BASE_URL}/products", params={"storeId": "homedepot", "categoryId": "power"}, timeout=10)
        if resp.status_code != 200:
            result.add_fail("GET /products?storeId=homedepot&categoryId=power", f"Status {resp.status_code}, expected 200")
            return
        
        data = resp.json()
        if len(data) != 6:
            result.add_fail("GET /products?storeId=homedepot&categoryId=power", f"Expected 6 products, got {len(data)}")
            return
        
        result.add_pass("GET /products?storeId=homedepot&categoryId=power - returns 6 power tools")
    except Exception as e:
        result.add_fail("GET /products?storeId=homedepot&categoryId=power", str(e))


def test_catalog_products_search():
    """Test GET /api/products?q=dewalt - returns DEWALT products"""
    try:
        resp = requests.get(f"{BASE_URL}/products", params={"q": "dewalt"}, timeout=10)
        if resp.status_code != 200:
            result.add_fail("GET /products?q=dewalt", f"Status {resp.status_code}, expected 200")
            return
        
        data = resp.json()
        if len(data) == 0:
            result.add_fail("GET /products?q=dewalt", "Expected DEWALT products, got 0")
            return
        
        # Check that all products contain "dewalt" in name (case-insensitive)
        for p in data:
            if 'dewalt' not in p['name'].lower():
                result.add_fail("GET /products?q=dewalt", f"Product {p['name']} doesn't contain 'dewalt'")
                return
        
        result.add_pass(f"GET /products?q=dewalt - returns {len(data)} DEWALT products")
    except Exception as e:
        result.add_fail("GET /products?q=dewalt", str(e))


def test_catalog_products_deals():
    """Test GET /api/products?deals=true - returns only products with oldPrice"""
    try:
        resp = requests.get(f"{BASE_URL}/products", params={"deals": "true"}, timeout=10)
        if resp.status_code != 200:
            result.add_fail("GET /products?deals=true", f"Status {resp.status_code}, expected 200")
            return
        
        data = resp.json()
        if len(data) == 0:
            result.add_fail("GET /products?deals=true", "Expected products with deals, got 0")
            return
        
        # Check all products have oldPrice
        for p in data:
            if 'oldPrice' not in p or p['oldPrice'] is None:
                result.add_fail("GET /products?deals=true", f"Product {p['id']} missing oldPrice")
                return
        
        result.add_pass(f"GET /products?deals=true - returns {len(data)} products with oldPrice")
    except Exception as e:
        result.add_fail("GET /products?deals=true", str(e))


def test_catalog_product_by_id():
    """Test GET /api/products/homedepot-p1 - returns single product"""
    try:
        resp = requests.get(f"{BASE_URL}/products/homedepot-p1", timeout=10)
        if resp.status_code != 200:
            result.add_fail("GET /products/homedepot-p1", f"Status {resp.status_code}, expected 200")
            return
        
        data = resp.json()
        if data.get('id') != 'homedepot-p1':
            result.add_fail("GET /products/homedepot-p1", f"Expected id=homedepot-p1, got {data.get('id')}")
            return
        
        result.add_pass("GET /products/homedepot-p1 - returns single product")
    except Exception as e:
        result.add_fail("GET /products/homedepot-p1", str(e))


def test_auth_register():
    """Test POST /api/auth/register - returns token and user"""
    global test_token, test_user_email
    try:
        test_user_email = f"test-{uuid.uuid4()}@example.com"
        payload = {
            "email": test_user_email,
            "password": "test1234",
            "name": "Test User"
        }
        resp = requests.post(f"{BASE_URL}/auth/register", json=payload, timeout=10)
        if resp.status_code != 200:
            result.add_fail("POST /auth/register", f"Status {resp.status_code}, expected 200. Response: {resp.text}")
            return
        
        data = resp.json()
        if 'token' not in data or 'user' not in data:
            result.add_fail("POST /auth/register", f"Missing token or user in response: {data}")
            return
        
        test_token = data['token']
        result.add_pass(f"POST /auth/register - returns token and user for {test_user_email}")
    except Exception as e:
        result.add_fail("POST /auth/register", str(e))


def test_auth_register_duplicate():
    """Test POST /api/auth/register with same email - expect 409"""
    try:
        if not test_user_email:
            result.add_fail("POST /auth/register (duplicate)", "No test_user_email from previous test")
            return
        
        payload = {
            "email": test_user_email,
            "password": "test1234",
            "name": "Test User"
        }
        resp = requests.post(f"{BASE_URL}/auth/register", json=payload, timeout=10)
        if resp.status_code != 409:
            result.add_fail("POST /auth/register (duplicate)", f"Status {resp.status_code}, expected 409")
            return
        
        result.add_pass("POST /auth/register (duplicate) - returns 409 conflict")
    except Exception as e:
        result.add_fail("POST /auth/register (duplicate)", str(e))


def test_auth_login():
    """Test POST /api/auth/login with correct credentials"""
    try:
        if not test_user_email:
            result.add_fail("POST /auth/login", "No test_user_email from previous test")
            return
        
        payload = {
            "email": test_user_email,
            "password": "test1234"
        }
        resp = requests.post(f"{BASE_URL}/auth/login", json=payload, timeout=10)
        if resp.status_code != 200:
            result.add_fail("POST /auth/login", f"Status {resp.status_code}, expected 200. Response: {resp.text}")
            return
        
        data = resp.json()
        if 'token' not in data or 'user' not in data:
            result.add_fail("POST /auth/login", f"Missing token or user in response: {data}")
            return
        
        result.add_pass("POST /auth/login - returns token and user")
    except Exception as e:
        result.add_fail("POST /auth/login", str(e))


def test_auth_login_wrong_password():
    """Test POST /api/auth/login with wrong password - expect 401"""
    try:
        if not test_user_email:
            result.add_fail("POST /auth/login (wrong password)", "No test_user_email from previous test")
            return
        
        payload = {
            "email": test_user_email,
            "password": "wrongpassword"
        }
        resp = requests.post(f"{BASE_URL}/auth/login", json=payload, timeout=10)
        if resp.status_code != 401:
            result.add_fail("POST /auth/login (wrong password)", f"Status {resp.status_code}, expected 401")
            return
        
        result.add_pass("POST /auth/login (wrong password) - returns 401")
    except Exception as e:
        result.add_fail("POST /auth/login (wrong password)", str(e))


def test_auth_me_without_token():
    """Test GET /api/auth/me without token - expect 401"""
    try:
        resp = requests.get(f"{BASE_URL}/auth/me", timeout=10)
        if resp.status_code != 401:
            result.add_fail("GET /auth/me (no token)", f"Status {resp.status_code}, expected 401")
            return
        
        result.add_pass("GET /auth/me (no token) - returns 401")
    except Exception as e:
        result.add_fail("GET /auth/me (no token)", str(e))


def test_auth_me_with_token():
    """Test GET /api/auth/me with token - returns user"""
    try:
        if not test_token:
            result.add_fail("GET /auth/me (with token)", "No test_token from previous test")
            return
        
        headers = {"Authorization": f"Bearer {test_token}"}
        resp = requests.get(f"{BASE_URL}/auth/me", headers=headers, timeout=10)
        if resp.status_code != 200:
            result.add_fail("GET /auth/me (with token)", f"Status {resp.status_code}, expected 200. Response: {resp.text}")
            return
        
        data = resp.json()
        if data.get('email') != test_user_email:
            result.add_fail("GET /auth/me (with token)", f"Expected email={test_user_email}, got {data.get('email')}")
            return
        
        result.add_pass("GET /auth/me (with token) - returns user")
    except Exception as e:
        result.add_fail("GET /auth/me (with token)", str(e))


def test_cart_get_empty():
    """Test GET /api/cart - empty cart with summary"""
    try:
        if not test_token:
            result.add_fail("GET /cart (empty)", "No test_token from previous test")
            return
        
        headers = {"Authorization": f"Bearer {test_token}"}
        resp = requests.get(f"{BASE_URL}/cart", headers=headers, timeout=10)
        if resp.status_code != 200:
            result.add_fail("GET /cart (empty)", f"Status {resp.status_code}, expected 200. Response: {resp.text}")
            return
        
        data = resp.json()
        if 'items' not in data or 'summary' not in data:
            result.add_fail("GET /cart (empty)", f"Missing items or summary: {data}")
            return
        
        if len(data['items']) != 0:
            result.add_fail("GET /cart (empty)", f"Expected 0 items, got {len(data['items'])}")
            return
        
        result.add_pass("GET /cart (empty) - returns empty cart with summary")
    except Exception as e:
        result.add_fail("GET /cart (empty)", str(e))


def test_cart_add_item():
    """Test POST /api/cart/items - add product"""
    try:
        if not test_token:
            result.add_fail("POST /cart/items", "No test_token from previous test")
            return
        
        headers = {"Authorization": f"Bearer {test_token}"}
        payload = {"productId": "homedepot-p1", "qty": 2}
        resp = requests.post(f"{BASE_URL}/cart/items", json=payload, headers=headers, timeout=10)
        if resp.status_code != 200:
            result.add_fail("POST /cart/items", f"Status {resp.status_code}, expected 200. Response: {resp.text}")
            return
        
        data = resp.json()
        if len(data['items']) != 1:
            result.add_fail("POST /cart/items", f"Expected 1 item, got {len(data['items'])}")
            return
        
        if data['items'][0]['qty'] != 2:
            result.add_fail("POST /cart/items", f"Expected qty=2, got {data['items'][0]['qty']}")
            return
        
        result.add_pass("POST /cart/items - adds product with qty=2")
    except Exception as e:
        result.add_fail("POST /cart/items", str(e))


def test_cart_add_item_increment():
    """Test POST /api/cart/items - increment existing product"""
    try:
        if not test_token:
            result.add_fail("POST /cart/items (increment)", "No test_token from previous test")
            return
        
        headers = {"Authorization": f"Bearer {test_token}"}
        payload = {"productId": "homedepot-p1", "qty": 1}
        resp = requests.post(f"{BASE_URL}/cart/items", json=payload, headers=headers, timeout=10)
        if resp.status_code != 200:
            result.add_fail("POST /cart/items (increment)", f"Status {resp.status_code}, expected 200. Response: {resp.text}")
            return
        
        data = resp.json()
        if len(data['items']) != 1:
            result.add_fail("POST /cart/items (increment)", f"Expected 1 item, got {len(data['items'])}")
            return
        
        if data['items'][0]['qty'] != 3:
            result.add_fail("POST /cart/items (increment)", f"Expected qty=3, got {data['items'][0]['qty']}")
            return
        
        result.add_pass("POST /cart/items (increment) - increments qty to 3")
    except Exception as e:
        result.add_fail("POST /cart/items (increment)", str(e))


def test_cart_add_second_item():
    """Test POST /api/cart/items - add second product"""
    try:
        if not test_token:
            result.add_fail("POST /cart/items (second)", "No test_token from previous test")
            return
        
        headers = {"Authorization": f"Bearer {test_token}"}
        payload = {"productId": "homedepot-p7", "qty": 1}
        resp = requests.post(f"{BASE_URL}/cart/items", json=payload, headers=headers, timeout=10)
        if resp.status_code != 200:
            result.add_fail("POST /cart/items (second)", f"Status {resp.status_code}, expected 200. Response: {resp.text}")
            return
        
        data = resp.json()
        if len(data['items']) != 2:
            result.add_fail("POST /cart/items (second)", f"Expected 2 items, got {len(data['items'])}")
            return
        
        result.add_pass("POST /cart/items (second) - adds second product, cart has 2 items")
    except Exception as e:
        result.add_fail("POST /cart/items (second)", str(e))


def test_cart_update_item():
    """Test PATCH /api/cart/items/homedepot-p1 - update qty to 5"""
    try:
        if not test_token:
            result.add_fail("PATCH /cart/items/homedepot-p1", "No test_token from previous test")
            return
        
        headers = {"Authorization": f"Bearer {test_token}"}
        payload = {"qty": 5}
        resp = requests.patch(f"{BASE_URL}/cart/items/homedepot-p1", json=payload, headers=headers, timeout=10)
        if resp.status_code != 200:
            result.add_fail("PATCH /cart/items/homedepot-p1", f"Status {resp.status_code}, expected 200. Response: {resp.text}")
            return
        
        data = resp.json()
        item = next((i for i in data['items'] if i['productId'] == 'homedepot-p1'), None)
        if not item:
            result.add_fail("PATCH /cart/items/homedepot-p1", "Product homedepot-p1 not found in cart")
            return
        
        if item['qty'] != 5:
            result.add_fail("PATCH /cart/items/homedepot-p1", f"Expected qty=5, got {item['qty']}")
            return
        
        result.add_pass("PATCH /cart/items/homedepot-p1 - updates qty to 5")
    except Exception as e:
        result.add_fail("PATCH /cart/items/homedepot-p1", str(e))


def test_cart_update_item_remove():
    """Test PATCH /api/cart/items/homedepot-p7 with qty=0 - removes item"""
    try:
        if not test_token:
            result.add_fail("PATCH /cart/items/homedepot-p7 (qty=0)", "No test_token from previous test")
            return
        
        headers = {"Authorization": f"Bearer {test_token}"}
        payload = {"qty": 0}
        resp = requests.patch(f"{BASE_URL}/cart/items/homedepot-p7", json=payload, headers=headers, timeout=10)
        if resp.status_code != 200:
            result.add_fail("PATCH /cart/items/homedepot-p7 (qty=0)", f"Status {resp.status_code}, expected 200. Response: {resp.text}")
            return
        
        data = resp.json()
        item = next((i for i in data['items'] if i['productId'] == 'homedepot-p7'), None)
        if item:
            result.add_fail("PATCH /cart/items/homedepot-p7 (qty=0)", "Product homedepot-p7 should be removed")
            return
        
        result.add_pass("PATCH /cart/items/homedepot-p7 (qty=0) - removes item")
    except Exception as e:
        result.add_fail("PATCH /cart/items/homedepot-p7 (qty=0)", str(e))


def test_cart_delete_item():
    """Test DELETE /api/cart/items/homedepot-p1 - removes item"""
    try:
        if not test_token:
            result.add_fail("DELETE /cart/items/homedepot-p1", "No test_token from previous test")
            return
        
        headers = {"Authorization": f"Bearer {test_token}"}
        resp = requests.delete(f"{BASE_URL}/cart/items/homedepot-p1", headers=headers, timeout=10)
        if resp.status_code != 200:
            result.add_fail("DELETE /cart/items/homedepot-p1", f"Status {resp.status_code}, expected 200. Response: {resp.text}")
            return
        
        data = resp.json()
        if len(data['items']) != 0:
            result.add_fail("DELETE /cart/items/homedepot-p1", f"Expected 0 items, got {len(data['items'])}")
            return
        
        result.add_pass("DELETE /cart/items/homedepot-p1 - removes item, cart is empty")
    except Exception as e:
        result.add_fail("DELETE /cart/items/homedepot-p1", str(e))


def test_cart_add_and_clear():
    """Test adding item then DELETE /api/cart - clears cart"""
    try:
        if not test_token:
            result.add_fail("DELETE /cart", "No test_token from previous test")
            return
        
        headers = {"Authorization": f"Bearer {test_token}"}
        
        # Add item first
        payload = {"productId": "homedepot-p1", "qty": 2}
        resp = requests.post(f"{BASE_URL}/cart/items", json=payload, headers=headers, timeout=10)
        if resp.status_code != 200:
            result.add_fail("DELETE /cart (setup)", f"Failed to add item: {resp.status_code}")
            return
        
        # Clear cart
        resp = requests.delete(f"{BASE_URL}/cart", headers=headers, timeout=10)
        if resp.status_code != 200:
            result.add_fail("DELETE /cart", f"Status {resp.status_code}, expected 200. Response: {resp.text}")
            return
        
        data = resp.json()
        if len(data['items']) != 0:
            result.add_fail("DELETE /cart", f"Expected 0 items, got {len(data['items'])}")
            return
        
        result.add_pass("DELETE /cart - clears cart")
    except Exception as e:
        result.add_fail("DELETE /cart", str(e))


def test_cart_invalid_product():
    """Test POST /api/cart/items with invalid productId - expect 404"""
    try:
        if not test_token:
            result.add_fail("POST /cart/items (invalid product)", "No test_token from previous test")
            return
        
        headers = {"Authorization": f"Bearer {test_token}"}
        payload = {"productId": "invalid-product-id", "qty": 1}
        resp = requests.post(f"{BASE_URL}/cart/items", json=payload, headers=headers, timeout=10)
        if resp.status_code != 404:
            result.add_fail("POST /cart/items (invalid product)", f"Status {resp.status_code}, expected 404")
            return
        
        result.add_pass("POST /cart/items (invalid product) - returns 404")
    except Exception as e:
        result.add_fail("POST /cart/items (invalid product)", str(e))


def test_cart_summary_calculations():
    """Test cart summary calculations are correct"""
    try:
        if not test_token:
            result.add_fail("Cart summary calculations", "No test_token from previous test")
            return
        
        headers = {"Authorization": f"Bearer {test_token}"}
        
        # Clear cart first
        requests.delete(f"{BASE_URL}/cart", headers=headers, timeout=10)
        
        # Add known products
        # Get product details first
        p1_resp = requests.get(f"{BASE_URL}/products/homedepot-p1", timeout=10)
        p1 = p1_resp.json()
        p1_price = p1['price']
        
        # Add 2 of p1
        payload = {"productId": "homedepot-p1", "qty": 2}
        resp = requests.post(f"{BASE_URL}/cart/items", json=payload, headers=headers, timeout=10)
        data = resp.json()
        
        # Calculate expected values
        expected_subtotal = round(p1_price * 2, 2)
        expected_delivery_fee = 0.0 if expected_subtotal >= 45 else 3.99
        expected_service_fee = round(expected_subtotal * 0.05, 2)
        expected_tax = round(expected_subtotal * 0.0875, 2)
        expected_total = round(expected_subtotal + expected_delivery_fee + expected_service_fee + expected_tax, 2)
        
        summary = data['summary']
        
        errors = []
        if summary['subtotal'] != expected_subtotal:
            errors.append(f"subtotal: expected {expected_subtotal}, got {summary['subtotal']}")
        if summary['deliveryFee'] != expected_delivery_fee:
            errors.append(f"deliveryFee: expected {expected_delivery_fee}, got {summary['deliveryFee']}")
        if summary['serviceFee'] != expected_service_fee:
            errors.append(f"serviceFee: expected {expected_service_fee}, got {summary['serviceFee']}")
        if summary['tax'] != expected_tax:
            errors.append(f"tax: expected {expected_tax}, got {summary['tax']}")
        if summary['total'] != expected_total:
            errors.append(f"total: expected {expected_total}, got {summary['total']}")
        
        if errors:
            result.add_fail("Cart summary calculations", "; ".join(errors))
            return
        
        result.add_pass("Cart summary calculations - all correct")
    except Exception as e:
        result.add_fail("Cart summary calculations", str(e))


def test_orders_empty_cart():
    """Test POST /api/orders with empty cart - expect 400"""
    try:
        if not test_token:
            result.add_fail("POST /orders (empty cart)", "No test_token from previous test")
            return
        
        headers = {"Authorization": f"Bearer {test_token}"}
        
        # Clear cart first
        requests.delete(f"{BASE_URL}/cart", headers=headers, timeout=10)
        
        # Try to place order
        payload = {"tip": 5, "deliveryOption": "standard"}
        resp = requests.post(f"{BASE_URL}/orders", json=payload, headers=headers, timeout=10)
        if resp.status_code != 400:
            result.add_fail("POST /orders (empty cart)", f"Status {resp.status_code}, expected 400")
            return
        
        data = resp.json()
        if "empty" not in data.get('detail', '').lower():
            result.add_fail("POST /orders (empty cart)", f"Expected 'empty' in error message, got: {data.get('detail')}")
            return
        
        result.add_pass("POST /orders (empty cart) - returns 400 with 'Cart is empty'")
    except Exception as e:
        result.add_fail("POST /orders (empty cart)", str(e))


def test_orders_place_order():
    """Test POST /api/orders with items > $45 - success, cart cleared"""
    global test_order_id
    try:
        if not test_token:
            result.add_fail("POST /orders", "No test_token from previous test")
            return
        
        headers = {"Authorization": f"Bearer {test_token}"}
        
        # Clear cart and add items totaling > $45
        requests.delete(f"{BASE_URL}/cart", headers=headers, timeout=10)
        
        # Add multiple items to exceed $45
        requests.post(f"{BASE_URL}/cart/items", json={"productId": "homedepot-p1", "qty": 5}, headers=headers, timeout=10)
        requests.post(f"{BASE_URL}/cart/items", json={"productId": "homedepot-p2", "qty": 3}, headers=headers, timeout=10)
        
        # Place order
        payload = {"tip": 5, "deliveryOption": "standard"}
        resp = requests.post(f"{BASE_URL}/orders", json=payload, headers=headers, timeout=10)
        if resp.status_code != 200:
            result.add_fail("POST /orders", f"Status {resp.status_code}, expected 200. Response: {resp.text}")
            return
        
        data = resp.json()
        
        # Check order ID starts with "ER-"
        if not data.get('id', '').startswith('ER-'):
            result.add_fail("POST /orders", f"Order ID should start with 'ER-', got: {data.get('id')}")
            return
        
        test_order_id = data['id']
        
        # Check order has required fields
        required_fields = ['id', 'userId', 'items', 'subtotal', 'deliveryFee', 'serviceFee', 'tax', 'tip', 'total', 'deliveryOption', 'address', 'status', 'createdAt']
        missing = [f for f in required_fields if f not in data]
        if missing:
            result.add_fail("POST /orders", f"Missing fields: {missing}")
            return
        
        # Verify cart is cleared
        cart_resp = requests.get(f"{BASE_URL}/cart", headers=headers, timeout=10)
        cart_data = cart_resp.json()
        if len(cart_data['items']) != 0:
            result.add_fail("POST /orders", f"Cart should be empty after order, got {len(cart_data['items'])} items")
            return
        
        result.add_pass(f"POST /orders - success, order {data['id']} placed, cart cleared")
    except Exception as e:
        result.add_fail("POST /orders", str(e))


def test_orders_get_cart_after_order():
    """Test GET /api/cart after placing order - should be empty"""
    try:
        if not test_token:
            result.add_fail("GET /cart (after order)", "No test_token from previous test")
            return
        
        headers = {"Authorization": f"Bearer {test_token}"}
        resp = requests.get(f"{BASE_URL}/cart", headers=headers, timeout=10)
        if resp.status_code != 200:
            result.add_fail("GET /cart (after order)", f"Status {resp.status_code}, expected 200")
            return
        
        data = resp.json()
        if len(data['items']) != 0:
            result.add_fail("GET /cart (after order)", f"Expected 0 items, got {len(data['items'])}")
            return
        
        result.add_pass("GET /cart (after order) - cart is empty")
    except Exception as e:
        result.add_fail("GET /cart (after order)", str(e))


def test_orders_list():
    """Test GET /api/orders - list contains placed order"""
    try:
        if not test_token:
            result.add_fail("GET /orders", "No test_token from previous test")
            return
        
        headers = {"Authorization": f"Bearer {test_token}"}
        resp = requests.get(f"{BASE_URL}/orders", headers=headers, timeout=10)
        if resp.status_code != 200:
            result.add_fail("GET /orders", f"Status {resp.status_code}, expected 200. Response: {resp.text}")
            return
        
        data = resp.json()
        if not isinstance(data, list):
            result.add_fail("GET /orders", f"Expected list, got {type(data)}")
            return
        
        if len(data) == 0:
            result.add_fail("GET /orders", "Expected at least 1 order, got 0")
            return
        
        result.add_pass(f"GET /orders - returns {len(data)} order(s)")
    except Exception as e:
        result.add_fail("GET /orders", str(e))


def test_orders_get_by_id():
    """Test GET /api/orders/{id} - retrieves order"""
    try:
        if not test_token:
            result.add_fail("GET /orders/{id}", "No test_token from previous test")
            return
        
        headers = {"Authorization": f"Bearer {test_token}"}
        
        # Get list of orders first
        list_resp = requests.get(f"{BASE_URL}/orders", headers=headers, timeout=10)
        orders = list_resp.json()
        if len(orders) == 0:
            result.add_fail("GET /orders/{id}", "No orders to retrieve")
            return
        
        order_id = orders[0]['id']
        
        # Get specific order
        resp = requests.get(f"{BASE_URL}/orders/{order_id}", headers=headers, timeout=10)
        if resp.status_code != 200:
            result.add_fail("GET /orders/{id}", f"Status {resp.status_code}, expected 200. Response: {resp.text}")
            return
        
        data = resp.json()
        if data.get('id') != order_id:
            result.add_fail("GET /orders/{id}", f"Expected id={order_id}, got {data.get('id')}")
            return
        
        result.add_pass(f"GET /orders/{order_id} - retrieves order")
    except Exception as e:
        result.add_fail("GET /orders/{id}", str(e))


def test_orders_get_invalid_id():
    """Test GET /api/orders/{id} with invalid id - expect 404"""
    try:
        if not test_token:
            result.add_fail("GET /orders/{invalid-id}", "No test_token from previous test")
            return
        
        headers = {"Authorization": f"Bearer {test_token}"}
        resp = requests.get(f"{BASE_URL}/orders/invalid-order-id", headers=headers, timeout=10)
        if resp.status_code != 404:
            result.add_fail("GET /orders/{invalid-id}", f"Status {resp.status_code}, expected 404")
            return
        
        result.add_pass("GET /orders/{invalid-id} - returns 404")
    except Exception as e:
        result.add_fail("GET /orders/{invalid-id}", str(e))


def test_orders_invalid_delivery_option():
    """Test POST /api/orders with invalid deliveryOption - expect 400"""
    try:
        if not test_token:
            result.add_fail("POST /orders (invalid deliveryOption)", "No test_token from previous test")
            return
        
        headers = {"Authorization": f"Bearer {test_token}"}
        
        # Add items to cart
        requests.delete(f"{BASE_URL}/cart", headers=headers, timeout=10)
        requests.post(f"{BASE_URL}/cart/items", json={"productId": "homedepot-p1", "qty": 10}, headers=headers, timeout=10)
        
        # Try to place order with invalid deliveryOption
        payload = {"tip": 5, "deliveryOption": "invalid-option"}
        resp = requests.post(f"{BASE_URL}/orders", json=payload, headers=headers, timeout=10)
        if resp.status_code != 400:
            result.add_fail("POST /orders (invalid deliveryOption)", f"Status {resp.status_code}, expected 400")
            return
        
        result.add_pass("POST /orders (invalid deliveryOption) - returns 400")
    except Exception as e:
        result.add_fail("POST /orders (invalid deliveryOption)", str(e))


def main():
    print("="*80)
    print("EquipRunner Backend API Test Suite")
    print(f"Testing: {BASE_URL}")
    print("="*80)
    print()
    
    # 1. Catalog tests (public)
    print("\n--- CATALOG TESTS ---")
    test_catalog_categories()
    test_catalog_stores()
    test_catalog_store_by_id()
    test_catalog_store_not_found()
    test_catalog_products_by_store()
    test_catalog_products_by_category()
    test_catalog_products_search()
    test_catalog_products_deals()
    test_catalog_product_by_id()
    
    # 2. Auth tests
    print("\n--- AUTH TESTS ---")
    test_auth_register()
    test_auth_register_duplicate()
    test_auth_login()
    test_auth_login_wrong_password()
    test_auth_me_without_token()
    test_auth_me_with_token()
    
    # 3. Cart tests (auth required)
    print("\n--- CART TESTS ---")
    test_cart_get_empty()
    test_cart_add_item()
    test_cart_add_item_increment()
    test_cart_add_second_item()
    test_cart_update_item()
    test_cart_update_item_remove()
    test_cart_delete_item()
    test_cart_add_and_clear()
    test_cart_invalid_product()
    test_cart_summary_calculations()
    
    # 4. Order tests (auth required)
    print("\n--- ORDER TESTS ---")
    test_orders_empty_cart()
    test_orders_place_order()
    test_orders_get_cart_after_order()
    test_orders_list()
    test_orders_get_by_id()
    test_orders_get_invalid_id()
    test_orders_invalid_delivery_option()
    
    # Summary
    success = result.summary()
    sys.exit(0 if success else 1)


if __name__ == "__main__":
    main()
