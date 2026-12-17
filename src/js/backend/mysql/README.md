- install

```bash
docker run -d --name mysql -e MYSQL_ROOT_PASSWORD=eleven -e MYSQL_DATABASE=eleven -p 3306:3306 mysql:latest
```

- run

```bash
docker exec -it mysql mysql -u root -p
```
