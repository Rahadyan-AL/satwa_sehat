# Step by Step to make this project
## preparation
1. Made new project
   ~~ bash
   nest new [project-name]
   ~~
2. Go into project folder
   ~~ bash
   cd [project-name]
   ~~
3. Install Prisma and Prisma Client
   ~~ bash
   npm install prisma --save-dev
   npm install @prisma/client
   ~~
4. Initialize Prisma
   ~~ bash
    npx prisma init
   ~~
5. Set up database connection in `.env` file
   - Change the `DATABASE_URL` variable to your database connection string.
6. Create database in Mysql
7. Make database schema in `prisma/schema.prisma` file
8. Migrate database
   ~~ bash
   npx prisma migrate dev
   ~~ 
9. Made prisma folder in `src` folder
10. Made prisma resource 
   ~~ bash
    nest g resource prisma
   ~~
   - note : prisma dont need controller, go on delete that one
   - delete `prisma.controller.ts` and `prisma.controller.spec.ts` files
## Project Structure Setup
1. Made user resource
    ~~ bash
    nest g resource user
    ~~
2. Made Auth resource
    ~~ bash
    nest g resource Auth
    ~~
3. Made news resource
   ~~ bash
   nest g resource news
   ~~
4. Made blog resource
   ~~ bash
   nest g resource blog
   ~~
5. Made form resource
   ~~ bash
   nest g resource Visit_form
   ~~
## Auth Set up
1. Install bcrypt & JWT
   ~~ bash
   npm install bcrypt
   npm install @nestjs/jwt @nestjs/passport passport passport-jwt
   ~~
   