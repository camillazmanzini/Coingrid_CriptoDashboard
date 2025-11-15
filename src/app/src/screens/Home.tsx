import Footer from "../components/Footer";
//import Header from "../components/Header";
import HomeCoinTable from "../components/Home_Table_Relevantes";
import HomeTrendTable from "../components/Home_Table_Tendencia";
import React, { useState } from "react";
import { Filters } from "../types/Filter";
import { View, Button, TouchableOpacity, Text, StyleSheet } from "react-native";

export default function Home() {
   const [activeTab, setActiveTab] = useState<"relevancia" | "tendencia">("relevancia");
    const defaultFilters: Filters =  {
       name: "",
       minPrice: "",
       maxPrice: "",
       min24h: "",
       max24h: "",
       sortOrder: "asc",
    };

    

    return (
        <View style={styles.container}>
            {/* Botões de aba */}
            <View style={styles.tabButtons}>
                <TouchableOpacity onPress={() => setActiveTab("relevancia")}>
                    <Text style={styles.tabText}>Relevância</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => setActiveTab("tendencia")}>
                    <Text style={styles.tabText}>Tendência</Text>
                </TouchableOpacity>
            </View>

            {/* Conteúdo principal */}
            <View style={styles.content}>
                {activeTab === "relevancia" ?
                    <HomeCoinTable filters={defaultFilters} /> :
                    <HomeTrendTable filters={defaultFilters} />}
            </View>

            <Footer />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#000", 
    },
    tabButtons: {
        flexDirection: "row",
        justifyContent: "space-around",
        marginVertical: 20,
    },
    tabText: {
        color: "#fff",
        fontSize: 18,
    },
    content: {
        flex: 1,
        alignItems: "center",
    },
});