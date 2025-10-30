import seed from "@/lib/seed";
import { databases, appwriteConfig } from "@/lib/appwrite";
import React from "react";
import { Button, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Search = () => {
  const testConnection = async () => {
    try {
      console.log("🔍 Testing Appwrite connection...");
      console.log("Database ID:", appwriteConfig.databaseId);
      console.log("Categories Collection:", appwriteConfig.categoriesCollectionId);
      
      const result = await databases.listDocuments(
        appwriteConfig.databaseId,
        appwriteConfig.categoriesCollectionId
      );
      console.log("✅ Connection successful! Documents:", result.documents.length);
    } catch (err: any) {
      console.log("❌ Connection failed!", err);
      console.log("Error details:", JSON.stringify(err, null, 2));
    }
  };

  return (
    <SafeAreaView>
      <Text>Search</Text>

      <View style={{ gap: 10, padding: 10 }}>
        <Button
          title="Test Connection"
          onPress={testConnection}
        />
        
        <Button
          title="Seed"
          onPress={() =>
            seed().catch((err: any) => {
              console.log("❌ Failed to seed!", err);
              console.log("Error details:", JSON.stringify(err, null, 2));
            })
          }
        />
      </View>
    </SafeAreaView>
  );
};

export default Search;
