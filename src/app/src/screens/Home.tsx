import Footer from "../components/Footer";
//import Header from "../components/Header";
import HomeCoinTable from "../components/Home_Table_Relevantes";
import HomeTrendTable from "../components/Home_Table_Tendencia";
import React, { useState } from "react";
import { View, Button, TouchableOpacity, Text } from "react-native";
import "../styles/global.css";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"relevancia" | "tendencia">("relevancia");

    return (
        <View >
            {/* Botões de aba */}
            <View >
                <TouchableOpacity onPress={() => setActiveTab("relevancia")}>
                    <Text >Relevância</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => setActiveTab("tendencia")}>
                    <Text >Tendência</Text>
                </TouchableOpacity>
            </View>

            {/* Conteúdo principal */}
            <View >
                {activeTab === "relevancia" ? <HomeCoinTable /> : <HomeTrendTable />}
            </View>

            <Footer />
        </View>
    );
}
