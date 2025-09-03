import time
from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from webdriver_manager.chrome import ChromeDriverManager
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.common.by import By

# Configuración de Chrome con perfil separado para Selenium
options = Options()
options.add_argument(r"--user-data-dir=C:\Users\WILLIAN SANCHEZ\AppData\Local\Google\Chrome\User Data")
options.add_argument(r"--profile-directory=Profile 2")

# Opciones extra
options.add_argument("--disable-dev-shm-usage")
options.add_argument("--no-sandbox")
options.add_argument("--remote-debugging-port=9222")


driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()), options=options)

# Abre WhatsApp Web directamente en el chat del número
telefono = "573186460757"  # con el indicativo de país
mensaje = "envia mensaje y pdf"
driver.get(f"https://web.whatsapp.com/send?phone={telefono}&text={mensaje}")

# Espera que cargue el chat (escanea QR si es primera vez)
time.sleep(15)

# Busca el input y simula ENTER para enviar
try:
    input_box = driver.find_element(By.XPATH, '//div[@title="Escribir un mensaje"]')
    input_box.send_keys(Keys.ENTER)
    print("✅ Mensaje enviado con éxito")
except Exception as e:
    print("⚠️ Error al enviar el mensaje:", e)

# Espera un poco para que se procese antes de cerrar
time.sleep(5)
driver.quit()
