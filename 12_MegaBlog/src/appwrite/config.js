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
}

 