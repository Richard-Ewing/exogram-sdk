FROM python:3.12-slim

WORKDIR /app
COPY LICENSE README.md /app/
COPY mcp-server /app/mcp-server

RUN pip install --no-cache-dir /app/mcp-server

ENV PYTHONUNBUFFERED=1
ENTRYPOINT ["mcp-server-exogram"]
