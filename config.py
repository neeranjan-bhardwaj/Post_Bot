from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    api_key_google:str

    class Config:
        env_file=".env"

setting=Settings()