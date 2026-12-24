import conf from "../conf/conf";
import { Client, TablesDB, ID, Storage, Query } from "appwrite";

export class Service {
    client = new Client();
    databases;
    bucket;

    constructor(){
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);

        this.tablesDB = new TablesDB(this.client);
        this.bucket = new Storage(this.client);
    }
    //Post or Create...
    async createPost({title, content, slug, featuredImage, status, userId}) {
       try{
            const result = await this.tablesDB.createRow({
            databaseId: conf.appwriteDatabaseID,
            collectionId: conf.appwriteCollectionID,
            rowId: slug,
            data: {
                    'title':title,
                    'content':content,
                    'featuredImage':featuredImage,
                    'status':status,
                    'userId':userId
                }
            });

            return result;

        } catch (error) { 
            console.log(`Error occured while database making ${error}`)
        }

    }
    
    //Put or Update...
    async updatePost(slug, {title, content, featuredImage, status}){
        try{
            const result = await this.tablesDB.updateRow({
                    databaseId: conf.appwriteDatabaseID,
                    collectionId: conf.appwriteCollectionID,
                    rowId: slug,
                    data: {
                        'title':title,
                        'content':content,
                        'featuredImage':featuredImage,
                        'status':status,
                    }
            });
            return result;
        }catch(exception){
            console.log(`Error occured while database making ${exception}`)
        }
    }

    //Delete...
    async deletePost(slug){
        try{
            const result = await this.tablesDB.deleteRow({
                databaseId:conf.appwriteDatabaseID,
                collectionId: conf.appwriteCollectionID,
                rowId: slug,
            });
            return true;
        }catch(e){
            console.log(`Error in database methods ${e}`)
            return false;
        }
    }

    //Get or Read...
    async getPost(slug){
        try{
            const result = await this.tablesDB.getRow({
                databaseId: conf.appwriteDatabaseID,
                collectionId: conf.appwriteCollectionID,
                rowId: slug
            });
            return result;
        }catch(e){
            console.log(`Error in database methods ${e}`)
        }
    }

    async getPosts(queries = [Query.equal("status", "active")]) {
        try {
            return await this.tablesDB.listRows({
                databaseId: conf.appwriteDatabaseId,
                collectionId: conf.appwriteCollectionId,
                queries,
            });
        } catch (error) {
            console.log("Appwrite service :: getPosts :: error", error);
            return false;
        }
    }

    async uploadFile(file){
        try{

            return await this.bucket.createFile({
                bucketId: conf.appwriteBucketId,
                fileId: ID.unique(),
                file,
            })

        }catch(e){
            console.log("Appwrite service :: uploadFile :: error", e);
            return false
        }
    }

    async deleteFile(fileId) {
        try {
            await this.bucket.deleteFile({
                bucketId: conf.appwriteBucketId,
                fileId,
            });
            return true;
        } catch (e) {
            console.log("Appwrite service :: deleteFile :: error",  e);
            return false;
        }
    }

    async getFilePreview(fileId) {
        try {
            return await this.bucket.getFilePreview({
                bucketId: conf.appwriteBucketId,
                fileId,
            });
        } catch (e) {
            console.log("Appwrite service :: getFilePreview :: error", e);
            return false;
        }
    }

}

const service = new Service()
export default service