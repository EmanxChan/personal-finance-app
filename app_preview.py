import streamlit as st
import pandas as pd
import streamlit.components.v1 as components
import os

st.set_page_config(layout="wide", page_title="Vault Finance")

# Navigation
st.sidebar.title("Vault Prototype")
page = st.sidebar.radio("Select Page", ["Dashboard", "Transactions"])

# Load HTML files
def load_html(filename):
    with open(filename, 'r') as f:
        return f.read()

if page == "Dashboard":
    html_content = load_html("dashboard_v2.html")
    # Inject script to handle navigation if we were linking them, 
    # but for Streamlit we just render the static view
    components.html(html_content, height=1200, scrolling=True)

elif page == "Transactions":
    html_content = load_html("transactions_preview.html")
    components.html(html_content, height=1200, scrolling=True)
