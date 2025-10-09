from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List

app = FastAPI(title="App API", version="0.1.0")


class Item(BaseModel):
    id: int
    name: str


_DB: List[Item] = []


@app.get("/health")
def health() -> dict:
    return {"status": "ok"}


@app.get("/items", response_model=List[Item])
def list_items() -> List[Item]:
    return _DB


@app.post("/items", status_code=201, response_model=Item)
def create_item(item: Item) -> Item:
    existing = next((i for i in _DB if i.id == item.id), None)
    if existing is not None:
        raise HTTPException(status_code=409, detail="Item with id already exists")
    _DB.append(item)
    return item
