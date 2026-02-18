from fastapi import FastAPI

app = FastAPI(
    title="Tutor CRM API",
    description="This is a placeholder for the backend API.",
    version="0.1.0",
)

@app.get("/")
def read_root():
    return {"message": "Welcome to the Tutor CRM Backend!"}
