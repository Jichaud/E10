function verNovedades() {
  let year = document.getElementById("year").value;
  let mes = document.getElementById("mes").value;
  let mesYear = mes + year;
  let verNovedadesValue = novedadesImpositivas[mesYear].link;
  let verNovedadesPublic = novedadesImpositivas[mesYear].public;
  window.open(verNovedadesValue, "");
}

function cargaInicio() {
  $("#gmp").prop("hidden", true);
  $("#monotributo").prop("hidden", true);
}

cargaInicio();

let novedadesImpositivas = {
  enero2027: {
    link: "https://docs.google.com/document/d/1jg1lnEDu_jasa2ROH2ZxoIpUP9IWjSgXnGzrYqhB-lw/edit?tab=t.0",
    public: "si",
  },
  febrero2027: {
    link: "https://docs.google.com/document/d/11e4m714nFS4VgHbX6Q4c7VknnA9mHGuUkCRVPGGh6sE/edit?tab=t.0",
    public: "no",
  },
  marzo2027: {
    link: "https://docs.google.com/document/d/1-UJDacQrgDQo5Qoek2nmqTT5-2izlmi991kddl-ikMQ/edit?tab=t.0",
    public: "no",
  },
  abril2027: {
    link: "https://docs.google.com/document/d/1L0eQU7KHJzatGXyl0DgWWPkAtTv80SSt_B-E68-5ZdY/edit?tab=t.0",
    public: "no",
  },
  mayo2027: {
    link: "https://docs.google.com/document/d/1xmsuDliK5GBXHXPSKN0gCLVde7vCcD0fKh1bgnerIPA/edit?tab=t.0",
    public: "no",
  },
  junio2027: {
    link: "https://docs.google.com/document/d/1ALXRAVRbI4teg34HDruLl1chnWG6YeDlpMQwo48HEYs/edit?tab=t.0",
    public: "no",
  },
  julio2027: {
    link: "https://docs.google.com/document/d/1ToyXpfeyd-5G5BZVZa6act5KiOSWJV4aO5SdjCAddeI/edit?tab=t.0",
    public: "no",
  },
  agosto2027: {
    link: "https://docs.google.com/document/d/1_OQnCiip-K2TPSPfGdYjJDGg-IAs1JicpSvMs71NqaA/edit?tab=t.0",
    public: "no",
  },
  septiembre2027: {
    link: "https://docs.google.com/document/d/1dyg-agIdnKpLxrwFiQpiMVNVULJHUbBqqHBQ8RXTmKA/edit?tab=t.0",
    public: "no",
  },
  octubre2027: {
    link: "https://docs.google.com/document/d/1Y2bsjsyrZzcYrSYkS-zhqQ1zxZUtLYWA4QHYfcAZh7E/edit?tab=t.0",
    public: "no",
  },
  noviembre2027: {
    link: "https://docs.google.com/document/d/1umXt8JKVKh_BimE7Aa5HXaWoGOhLmB2us4eUBwGs00g/edit?tab=t.0",
    public: "no",
  },
  diciembre2027: {
    link: "https://docs.google.com/document/d/1e2bO3-XpiZsy3w-Gn2Wa_UTWw9QiYpHlB--RrHVKS9Y/edit?tab=t.0",
    public: "no",
  },
  enero2026: {
    link: "https://docs.google.com/document/d/1OXDwE27jZuiTa5I3ZWJdsEtKRIw2SuOWc6GcOVLZuoo/edit?usp=sharing",
    public: "si",
  },
  febrero2026: {
    link: "https://docs.google.com/document/d/11A_XZPmfNBfv4f1BlXEaMfKOFyUbNhPbVufNvxGMVKU/edit?usp=sharing",
    public: "si",
  },
  marzo2026: {
    link: "https://docs.google.com/document/d/1_b7xOwkGWHBZyTtnaNC3U2--LlxhpwxTuycWRvYG_fY/edit?usp=sharing",
    public: "si",
  },
  abril2026: {
    link: "https://docs.google.com/document/d/1YdLl1c6FXxr5KuEMe00h6V-PMRN9CdY9r0EhTMWfX7g/edit?usp=sharing",
    public: "si",
  },
  mayo2026: {
    link: "https://docs.google.com/document/d/1JOcKSqqPhLA0c5a3dZ6UPjQJZuJaSK4S1ec-j2aLg3A/edit?usp=sharing",
    public: "si",
  },
  junio2026: {
    link: "https://docs.google.com/document/d/1GMHNcLty-xLtO0EUJwKK8D7WG4W2VZSQm7GFpPOrMu0/edit?usp=sharing",
    public: "si",
  },
  julio2026: {
    link: "https://docs.google.com/document/d/1klBv_DBBmc64V05sXiTfKJD8a9VWgMlvFObc40HAaS0/edit?usp=sharing",
    public: "si",
  },
  agosto2026: {
    link: "https://docs.google.com/document/d/10mcNndkqN0u3qfYKA2bDA1MwTCdHakKxkZCZoYlGiPU/edit?usp=sharing",
    public: "si",
  },
  septiembre2026: {
    link: "https://docs.google.com/document/d/16dVVkDiKVWBF-nqDm2lviZVYk7ci-Dw65MxR6BlmRG0/edit?usp=sharing",
    public: "si",
  },
  octubre2026: {
    link: "https://docs.google.com/document/d/1HNvK6HysgT_l5iC5dEq2g6yMsUfyQweaOplOSEYZGzE/edit?usp=sharing",
    public: "si",
  },
  noviembre2026: {
    link: "https://docs.google.com/document/d/1u79yJzabfZlt1JtfOjroJ-278-FHyzIItXvvQZte8Mk/edit?usp=sharing",
    public: "si",
  },
  diciembre2026: {
    link: "https://docs.google.com/document/d/1i7CWZvPOvj5QtzwS2kFTzWBAWrZYbeAL4QPq7DHx_8A/edit?usp=sharing",
    public: "si",
  },
  enero2025: {
    link: "https://docs.google.com/document/d/1VoINLRZnxKUCrhCJoJbirvq3lN-RQrokyRciKKNiCtk/edit?usp=sharing",
    public: "si",
  },
  febrero2025: {
    link: "https://docs.google.com/document/d/15MzI-tcZyRXwgicMFONcPi0JTo5nfkRZ7EoXulFDmu8/edit?usp=sharing",
    public: "si",
  },
  marzo2025: {
    link: "https://docs.google.com/document/d/19MloTXkjUfF4jrvkGU8y7exrlrTltKxtSWmNkJFlfx8/edit?usp=sharing",
    public: "si",
  },
  abril2025: {
    link: "https://docs.google.com/document/d/1uJHGlv1E-l38mNX_rl44DI7qwQBQBzQnpViqUwg90f4/edit?usp=sharing",
    public: "si",
  },
  mayo2025: {
    link: "https://docs.google.com/document/d/1RMIVQbpZlsLG0aZ7PAZ7HEs8K1sdB2XQvvmy0z_j8Ns/edit?usp=sharing",
    public: "si",
  },
  junio2025: {
    link: "https://docs.google.com/document/d/13aef9XbstLNmJT4CPewKYMyyJAfA6IkefmOnlav7yjY/edit?usp=sharing",
    public: "si",
  },
  julio2025: {
    link: "https://docs.google.com/document/d/1Qb9coSKcfxUUEJskanH-Wl42-b7jeVa7EeHmzKbrw2o/edit?usp=sharing",
    public: "si",
  },
  agosto2025: {
    link: "https://docs.google.com/document/d/1PvgKh9txJXXqs3qDQeu_iC0-YMVlqE8naklK646biv4/edit?usp=sharing",
    public: "si",
  },
  septiembre2025: {
    link: "https://docs.google.com/document/d/1sWgCwwBWEx7t3mw9jDWWa_lXFnzFhEimONKqvqXt8UE/edit?usp=sharing",
    public: "si",
  },
  octubre2025: {
    link: "https://docs.google.com/document/d/1O5p5-WEA9n-gbW3flrR1n-qla4bm-nLIjWPqMLvPmro/edit?usp=sharing",
    public: "si",
  },
  noviembre2025: {
    link: "https://docs.google.com/document/d/15MGV5ir3KgWCqXlAzvOZFh6oscnflRwQLLXry3i0sz0/edit?usp=sharing",
    public: "si",
  },
  diciembre2025: {
    link: "https://docs.google.com/document/d/18Asr1iKNOzAjEZkt1Tm6Ox8rsZbUA1ozVo63u5toBhY/edit?usp=sharing",
    public: "si",
  },
  enero2024: {
    link: "https://docs.google.com/document/d/1OxaS-VK5EFfuauN3Sk_V1diU0E6kGFSIzLwUV2gITg0/edit",
    public: "si",
  },
  febrero2024: {
    link: "https://docs.google.com/document/d/1S91-hSezLMwK7anmsqHrN6xliyZnLmIZCZ6iEAroK0w/edit",
    public: "si",
  },
  marzo2024: {
    link: "https://docs.google.com/document/d/1EaVJC18NFvXxZN7Ikqjh-vwFUvJVxv4PtAuHmfUX6aI/edit",
    public: "si",
  },
  abril2024: {
    link: "https://docs.google.com/document/d/14TQmEB-aD0Q41ztcpowFxS6zMWvCSIyAlHXeHQng9SQ/edit",
    public: "si",
  },
  mayo2024: {
    link: "https://docs.google.com/document/d/1y3wXpuxv9F_oxd9Hn4TMc6DBoQXlz1wXQg04A1nDzOI/edit",
    public: "si",
  },
  junio2024: {
    link: "https://docs.google.com/document/d/1_w_lwiqpFcX6p2GrISnstO-pHQcecCkIEBXqxkGc7p0/edit",
    public: "si",
  },
  julio2024: {
    link: "https://docs.google.com/document/d/1mXuD-SliqgvXwsDt-XWeCldVI4x7IaA1WRgBl6NWuFE/edit",
    public: "si",
  },
  agosto2024: {
    link: "https://docs.google.com/document/d/1yVF8zaaVTm8XsHofNfhqG8t3hU_sPjzxakCmWTiobSg/edit",
    public: "si",
  },
  septiembre2024: {
    link: "https://docs.google.com/document/d/1amLgRJomIbLQLXiULdI84ZlAi0yyUatXmKIWknyU5so/edit",
    public: "si",
  },
  octubre2024: {
    link: "https://docs.google.com/document/d/1WZTxL7WJlFu9pvu2c08n5NxirJ1pzy6c1TW7UGMyh0Q/edit",
    public: "si",
  },
  noviembre2024: {
    link: "https://docs.google.com/document/d/1DtFWu4YNXm2xbyQoOwcAsbDfTSHhQ9uMYz-pQNX-0y8/edit",
    public: "si",
  },
  diciembre2024: {
    link: "https://docs.google.com/document/d/1Aia_gsLqE-pFYcYSmOyoj9vDH3v7da2H-cKtCW_lsIU/edit",
    public: "si",
  },
  enero2023: {
    link: "https://docs.google.com/document/d/1UbObPtG9z9HS3h9oQTKzVz179NoHJQhbcGm_1GHTTsk/edit",
    public: "si",
  },
  febrero2023: {
    link: "https://docs.google.com/document/d/1RU7wVt951B4boAmt8aZwSlvoRuiQuutmyCajFebOowY/edit",
    public: "si",
  },
  marzo2023: {
    link: "https://docs.google.com/document/d/1zxRMqNeT8aUfHWgJDItOLL5VoaILNcr2sIPw2ZNOFe0/edit",
    public: "si",
  },
  abril2023: {
    link: "https://docs.google.com/document/d/17nw4n5m-CJ5_s3AJMzY9mejYr5n-DaIkIwyICPIgXHw/edit",
    public: "si",
  },
  mayo2023: {
    link: "https://docs.google.com/document/d/1IIIU_kSiga4ElbPmgMMAGYw7T2InsjZEEu7K_5oiGjg/edit",
    public: "si",
  },
  junio2023: {
    link: "https://docs.google.com/document/d/14xHpmebowSTMpmoh6UN8jdV_smkUYozJ2EGIoF-lgRA/edit",
    public: "si",
  },
  julio2023: {
    link: "https://docs.google.com/document/d/128oz3CdUiFEqgXp7FPG094r0iImPAzYESjOPdXnKREI/edit",
    public: "si",
  },
  agosto2023: {
    link: "https://docs.google.com/document/d/1nq9tOAq-xd1cTkJ4eRH672I-njU04PaPku5DuVfhW2A/edit",
    public: "si",
  },
  septiembre2023: {
    link: "https://docs.google.com/document/d/1lt8BqIA6ZQ0bf9M_FVfpGToBAIMEuPOFFPMkGf6xI0g/edit",
    public: "si",
  },
  octubre2023: {
    link: "https://docs.google.com/document/d/1-S1fJ8StwfxFAKM1o-vjcqBzyV52fxiECgYl2fOz2iI/edit",
    public: "si",
  },
  noviembre2023: {
    link: "https://docs.google.com/document/d/1REl9iPTT_sV6blBlDVLxiBo0yvbamNxX1LzLbY9kc6s/edit",
    public: "si",
  },
  diciembre2023: {
    link: "https://docs.google.com/document/d/1Cq7imYxuy9DAQwDnALPIppNmKVy501dzs45TMb48pcw/edit",
    public: "si",
  },
  enero2022: {
    link: "https://docs.google.com/document/d/1z1MWLqd__9w3Ouydt55wYr4MwGR2ww7CyNtN2i_AlM0/edit",
    public: "si",
  },
  febrero2022: {
    link: "https://docs.google.com/document/d/1TGGxRrKfLcfs8WVvqCsocfi6wfNJUNlZ98_3q5UKWtY/edit",
    public: "si",
  },
  marzo2022: {
    link: "https://docs.google.com/document/d/1Zf7TUWQ1yn8mmQugP4etuzG3RPQnsizZ38tFvvRpJpU/edit",
    public: "si",
  },
  abril2022: {
    link: "https://docs.google.com/document/d/1VOD-xKHaqQtRAU_dZEPpTGxfQsghNBHje4Tq1Bo4c-M/edit",
    public: "si",
  },
  mayo2022: {
    link: "https://docs.google.com/document/d/1l_A19Cjs2ZG6YcUQs_2BZErXxa3SZ4SgiCWBdKhfZfo/edit",
    public: "si",
  },
  junio2022: {
    link: "https://docs.google.com/document/d/1asmcEL_idn1RZXXPoJlQw5zK7-pj43gwhlsEB90PNlI/edit",
    public: "si",
  },
  julio2022: {
    link: "https://docs.google.com/document/d/1WeEH51oO6nZYb_O71ZKJu87oYgLqaN8RBvXxCEvFA3A/edit",
    public: "si",
  },
  agosto2022: {
    link: "https://docs.google.com/document/d/1DZMoF0DvPstC6ZA64CUuI_i6mwBztKcV8rAgPYwsZpc/edit",
    public: "si",
  },
  septiembre2022: {
    link: "https://docs.google.com/document/d/1GDmr6PQO-hvy1yoJ30RKtJu0UEvqUKEIhyLuaVTvFO8/edit",
    public: "si",
  },
  octubre2022: {
    link: "https://docs.google.com/document/d/1rD_nH0KBFCAE5mx1j3eUEPDPDeuilRYJhEmvBC1KgyM/edit",
    public: "si",
  },
  noviembre2022: {
    link: "https://docs.google.com/document/d/1X3_rkqreXun31j1PFlkcMlmqqnU73SPKfosmL8VMEhs/edit",
    public: "si",
  },
  diciembre2022: {
    link: "https://docs.google.com/document/d/1rGqaqRmxBN4Tto_OQn44ZdPeH9qwrHLqErhbR5F_R1I/edit",
    public: "si",
  },
  enero2021: {
    link: "https://docs.google.com/document/d/1l6Raq8Q03d7MEStBL1Qnv5u5bjdqIBzx4WHNOLCEcCA/edit",
    public: "si",
  },
  febrero2021: {
    link: "https://docs.google.com/document/d/1Tlk0zmv3DHC0LsBMBXdbWl1ismcAXJYcTsyt9LCL0pE/edit",
    public: "si",
  },
  marzo2021: {
    link: "https://docs.google.com/document/d/1VgGcT2SHsAYpvlYo6tdVLx6nwtI3yPonPXVVqOoqM-c/edit",
    public: "si",
  },
  abril2021: {
    link: "https://docs.google.com/document/d/1Sgnw1N0kYU299joQfyP_r3P2QuUMD31e4vUII5Agqvk/edit",
    public: "si",
  },
  mayo2021: {
    link: "https://docs.google.com/document/d/1uHc4l9xgIuML-Qthie5PXxAFDTbv-t_rNN90uyqyEEI/edit",
    public: "si",
  },
  junio2021: {
    link: "https://docs.google.com/document/d/1pv7eg75WW8HsZyLJEhd0tCnbeLr-afXZUcyxZuhO0zk/edit",
    public: "si",
  },
  julio2021: {
    link: "https://docs.google.com/document/d/1jWW15pfC2hC7JCc0FXDNMzEOkA5Wt9uuUsTEW1l-kcU/edit",
    public: "si",
  },
  agosto2021: {
    link: "https://docs.google.com/document/d/1CkkKqlbg3UEfoCP9xl53RzDQfZ0uNlIUsGb9GHK_fJo/edit",
    public: "si",
  },
  septiembre2021: {
    link: "https://docs.google.com/document/d/11D1VirEv7exjX1EVeJ40WmaVqW8qtOh0yRpguRhS4kQ/edit",
    public: "si",
  },
  octubre2021: {
    link: "https://docs.google.com/document/d/1h3YNY_ylXum7tPzm_RQLedM3P3mMRQelyxF_CQt_KaQ/edit",
    public: "si",
  },
  noviembre2021: {
    link: "https://docs.google.com/document/d/1aSwMX7GCfBq5rooauAoCCEBn2BrYvuqMZAs1-HaJ6II/edit",
    public: "si",
  },
  diciembre2021: {
    link: "https://docs.google.com/document/d/1nhdPD021tYnDCbB7CqPchNqhpwA0DdB6z4Lag8h6IEc/edit",
    public: "si",
  },
  enero2020: {
    link: "https://docs.google.com/document/d/1UodyRLvXL_j6BwDpT_58SXX-8Zx7VBb45Q3kjqbnaq4/edit",
    public: "si",
  },
  febrero2020: {
    link: "https://docs.google.com/document/d/1LVPq8ZP3fIiyHwRICXZ2CrWi97Ix-rSe_VkSmz6JeH0/edit",
    public: "si",
  },
  marzo2020: {
    link: "https://docs.google.com/document/d/1a1_ZaTc-1becrQ1fn0Py2wCc9F8DyGP3YT39OkBRda8/edit",
    public: "si",
  },
  abril2020: {
    link: "https://docs.google.com/document/d/1FlkXCKynH1gbPwPujFL4xxaPxa8GuaX1tEW05LWPnoE/edit",
    public: "si",
  },
  mayo2020: {
    link: "https://docs.google.com/document/d/1M_eY7f-4__i6_SmDiBHilF4jLePj6XnAJvZc0Mug8BE/edit",
    public: "si",
  },
  junio2020: {
    link: "https://docs.google.com/document/d/15l5T1NbLFzOrvCNirCrveYME5PQAV_n0WLb5ayEdD0E/edit",
    public: "si",
  },
  julio2020: {
    link: "https://docs.google.com/document/d/1Spx-3vxpbXggZACszpW_6WEiCKiZg32Co388SbP9MM4/edit",
    public: "si",
  },
  agosto2020: {
    link: "https://docs.google.com/document/d/1kv60Wl1dbYLLVDcCM2mPVld4qRTLZz21MjsZYxzrMD8/edit",
    public: "si",
  },
  septiembre2020: {
    link: "https://docs.google.com/document/d/1y37Lw4UiJXkOj4w5aA5llgNA9Yjw3JoI3Bcqnoukfys/edit",
    public: "si",
  },
  octubre2020: {
    link: "https://docs.google.com/document/d/1qZAdbP7FBab4y04RjnQXHb6vKWzntBZ49gy0DIw4k88/edit",
    public: "si",
  },
  noviembre2020: {
    link: "https://docs.google.com/document/d/14J9MHnsGEaLG5mSOYu3pc20iJMwN9xwrj_Ir104ud4I/edit",
    public: "si",
  },
  diciembre2020: {
    link: "https://docs.google.com/document/d/1MoolQ7xqzlNlIyRbYBOgbaGS53HMrWVtvyOmkcoIefc/edit",
    public: "si",
  },
};

let impuestosNovedades = {
  year2027: {
    agipLink:
      "https://docs.google.com/document/d/1-o9WlShkGrcy-S5s8sc3dW0Ot0-_1owr1clkUervgaE/edit?tab=t.0",
    arbaLink:
      "https://docs.google.com/document/d/1Zt6siLmXhGQPg8AbMRLLQHhZ2_PaVj9GGAJOD_2FEyM/edit?tab=t.0",
    bienesPersonalesLink:
      "https://docs.google.com/document/d/1HR0ytBOaIHenZNeDe15jWOuahG_PkNNIvL3AjjmAcF8/edit?tab=t.0",
    convenioMultilateralLink:
      "https://docs.google.com/document/d/18QBqQ-LIArfZF29vDbVvtEuVTiyrS2FgpzYP5TcAhPI/edit?tab=t.0",
    deInteresLink:
      "https://docs.google.com/document/d/1QkWln0diHus0lbNO0wKmqvI-epuQgpLrMpiE0QeLok4/edit?tab=t.0",
    gananciasLink:
      "https://docs.google.com/document/d/1KDop0yrNlBsAirECdX0cQCHLvUZl4MotKNZXXMoKNWE/edit?tab=t.0",
    gmpLink: "no",
    impuestosVariosLink:
      "https://docs.google.com/document/d/1UTLp7TJvoDXkSHwByoGZs0zBgEuYgKfp45eMb-y5gPk/edit?tab=t.0",
    ivaLink:
      "https://docs.google.com/document/d/1xXISW_DQMS2gQR2lwy_bLLKOvGAH99AQ_i-U444QOx0/edit?tab=t.0",
    monotributoLink:
      "https://docs.google.com/document/d/1Txaplu1TNRQLoAapwJkmXwdzBu6hRvKGNP-WSYUQco4/edit?tab=t.0",
    previsionalLink:
      "https://docs.google.com/document/d/1J_SJ51OdWBRxLS7MMXeuNK17qfmMBFBU88558xgG2Yg/edit?tab=t.0",
    procedimientoLink:
      "https://docs.google.com/document/d/1H-4WEqI8ugbjJ59L80kp_Pw9YRWVzldSQtY4QUkokNk/edit?tab=t.0",
  },
  year2026: {
    agipLink:
      "https://docs.google.com/document/d/1T2D72ivl8R829A4gB6fbuMyG_1v-2O0PsXaWLmo-KD0/edit?usp=sharing",
    arbaLink:
      "https://docs.google.com/document/d/151txMr6-6G1yjZ3xvDL1LsoT9JvYUN9jNdSzw89AR4s/edit?usp=sharing",
    bienesPersonalesLink:
      "https://docs.google.com/document/d/1X_grUYbPrQ8PowzRtU4Mjn4KuAud4kwEsCTCB7zawG4/edit?usp=sharing",
    convenioMultilateralLink:
      "https://docs.google.com/document/d/11SnNk3eFePdQ5aEgJ5fgxtW-FUFSoYQmoWqfLgqa7Vk/edit?usp=sharing",
    deInteresLink:
      "https://docs.google.com/document/d/1z8tvbdOCgxn3zFMPJ3RjiZ7fyBQcEoj7d1mHeatoS70/edit?usp=sharing",
    gananciasLink:
      "https://docs.google.com/document/d/1jEA1EvKklLor6BJ-FtCnsRYUHWI0cBAkoKxpVaYDQiQ/edit?usp=sharing",
    gmpLink: "no",
    impuestosVariosLink:
      "https://docs.google.com/document/d/1LK0t7QQWvwqbukAJQ4Oz8rW2H4gIwtr2lHbd-vTksDA/edit?usp=sharing",
    ivaLink:
      "https://docs.google.com/document/d/11hlggsBpfUtijN-X08bzVI6J9zNUgrG34Z4hMX1_mag/edit?usp=sharing",
    monotributoLink:
      "https://docs.google.com/document/d/1WX_XIz1w8cn37tCfpbD83_xlGwMHBifVuCU555QO5lM/edit?usp=sharing",
    previsionalLink:
      "https://docs.google.com/document/d/1JYZL6Jl_CtDr451CeQhuWCinIDmdUrbfR-FNas4EEpI/edit?usp=sharing",
    procedimientoLink:
      "https://docs.google.com/document/d/1UzreWzvtkK0ykQzPjjmhHIXXyIr3AB1SDT8udyro49Q/edit?usp=sharing",
  },
  year2025: {
    agipLink:
      "https://docs.google.com/document/d/1vRD0d5MRWbt-t-ywTsWoopxtw6pBAUo9867_Tf6c-30/edit?usp=sharing",
    arbaLink:
      "https://docs.google.com/document/d/1gx3494JAq98mnqQdoGYtIPq2Mb3t8y3hgFjSrNoHTv8/edit?usp=sharing",
    bienesPersonalesLink:
      "https://docs.google.com/document/d/1qZgMEbXa8dvGgjV6u457JdQsoISJLhntkjlTG94W180/edit?usp=sharing",
    convenioMultilateralLink:
      "https://docs.google.com/document/d/17hrEBRvh1d9VZNIF5pCA4KUa1PyDLalk92Vg_4xW8wA/edit?usp=sharing",
    deInteresLink:
      "https://docs.google.com/document/d/1RGLrmujcIG1fk8xk9fYpFOmQbOcYu6XxRKyBXZCYQdU/edit?usp=sharing",
    gananciasLink:
      "https://docs.google.com/document/d/1aj9i8NFfNpjRnkwiMY_xj1d5a1TMQCFcfsI04bRtKdI/edit?usp=sharing",
    gmpLink: "no",
    impuestosVariosLink:
      "https://docs.google.com/document/d/1XQtP-L_c0Cjdckjhbs3VtrhUMjuvDeuiJU2ccHKH9Ew/edit?usp=sharing",
    ivaLink:
      "https://docs.google.com/document/d/1U4PXGuZvelZMeBHi36zYtDaQCOxWthelmrCb3reURZg/edit?usp=sharing",
    monotributoLink:
      "https://docs.google.com/document/d/1t3lVFrjp-Rkv_DM409_wsphywFTnifzsY17k2hyttj4/edit?usp=sharing",
    previsionalLink:
      "https://docs.google.com/document/d/11xT_LBP-vj6PjbJlCusNfMwv-n75D3Sxe2Fg0LL0WOY/edit?usp=sharing",
    procedimientoLink:
      "https://docs.google.com/document/d/1BoErWl7UUOF05R2-lh53btDib5dx4udIie1C595I-ss/edit?usp=sharing",
  },
  year2024: {
    agipLink:
      "https://docs.google.com/document/d/1oNONUCkrYGHb3DsFki62JSGB5Knx8fIQCXN--SbTx6Y/edit",
    arbaLink:
      "https://docs.google.com/document/d/13nv7vONvoA1f_gyBhrhFWse10fGjHPJN55BktXstqFI/edit",
    bienesPersonalesLink:
      "https://docs.google.com/document/d/1j0TnyRp29szAkdkmhBX91Y075c6TZOKDFheO1cjqvf8/edit",
    convenioMultilateralLink:
      "https://docs.google.com/document/d/1NPCwT_qIZ5ttqAr6zsx92gaN_Xtv2_ND0LtDmNX8yT8/edit",
    deInteresLink:
      "https://docs.google.com/document/d/1jgWcEUgNqkx2qUA5aGh2jyhJVrN87dwFBpUibUY2l4U/edit",
    gananciasLink:
      "https://docs.google.com/document/d/1NjXsCPKiMuEbZgdlxtnIsqWQiRQphL93t5P1IuXWosU/edit",
    gmpLink: "no",
    impuestosVariosLink:
      "https://docs.google.com/document/d/1fnrqy9dTJ_NZ20i2VyaL3APltWeIo0aDwwBQyE-Xv0g/edit",
    ivaLink:
      "https://docs.google.com/document/d/1LR621FjkKulD2ajYgI2qIkJumx39al0NuWa4FawCWWM/edit",
    monotributoLink:
      "https://docs.google.com/document/d/1rII_84lzKqY9A35jnyEVDj4ajN9ZdlAqnrAQxL9Yx50/edit",
    previsionalLink:
      "https://docs.google.com/document/d/1P_lgoRLpX7lci_uEdnGFg7Opu75bn7iff6p5CpibxpE/edit",
    procedimientoLink:
      "https://docs.google.com/document/d/1OpSzbJwMO9XMoPli_nSdCK3JWfuluC5WMoBSEMpszkg/edit",
  },
  year2023: {
    agipLink:
      "https://docs.google.com/document/d/1a9BplIC2XxxGYbJTdrHFiR4bBpvlflygiBWgK-7bTRU/edit",
    arbaLink:
      "https://docs.google.com/document/d/16xDY4cGB1KHXDPePFitMrK9dNw3gYHJaYbv7YF1UPPY/edit",
    bienesPersonalesLink:
      "https://docs.google.com/document/d/1BYqxfaB76Tbvnpj3mjjfGhVFtT-ZsxoIrh_1MJP2p0Q/edit",
    convenioMultilateralLink:
      "https://docs.google.com/document/d/1b80HvQ08ICRBBBUWZ5iy6KyjkBNXlpoRUMwSl6lHKZA/edit",
    deInteresLink:
      "https://docs.google.com/document/d/1EZmOxl6v0l0AZeXY-I_11FyQoc0Pet57vFBIjepFruI/edit",
    gananciasLink:
      "https://docs.google.com/document/d/1kKyivi7Zsi_Y4E30W1Cukm4sLLGHQ11ZbntFQVRC2yc/edit",
    gmpLink: "no",
    impuestosVariosLink:
      "https://docs.google.com/document/d/1rTyYTdeP3DAyTjeNx7Wpv3lz0R5HpbCax9UiLSY7YDk/edit",
    ivaLink:
      "https://docs.google.com/document/d/1NtfS9trQ7wfnjIF6gDKCFMkk9Lb4yGaQvH665_I1dx4/edit",
    monotributoLink:
      "https://docs.google.com/document/d/11twJlBbmSIqDkQnXnJGx54G0euMuUO8eR24Nvq-FqA4/edit",
    previsionalLink:
      "https://docs.google.com/document/d/1A0DsTGh_q3O1nOQg4kRwbgV2s4hRnhETf7H8fWvuHzk/edit",
    procedimientoLink:
      "https://docs.google.com/document/d/1vnlidSzm_jekuh73XZhmR5_qw3yA_jcMqcAUwc9KCT8/edit",
  },
  year2022: {
    agipLink:
      "https://docs.google.com/document/d/17UgTvdpdB_SNfvUAywyJ4-TH--ONH9tvl_HPMxDtkRs/edit",
    arbaLink:
      "https://docs.google.com/document/d/1wN7QeKFPSARddEORgmkC58b6p2eERcHtjfI_oJ4oeqA/edit",
    bienesPersonalesLink:
      "https://docs.google.com/document/d/1e4JjOXR1-SHq1KDQqiFeEpHCKppiJZf4pV5YLrVB3ls/edit",
    convenioMultilateralLink:
      "https://docs.google.com/document/d/1768tjM1DVrhGLAjR_uZUjcgXbh5cz6zzgryfxNrTyJM/edit",
    deInteresLink:
      "https://docs.google.com/document/d/10bvFaP0XOod0zvBKIENZ8l8zDGqf4EnwrnL52TtjsSI/edit",
    gananciasLink:
      "https://docs.google.com/document/d/12tHvPCAJ1D2IpFRdXntlfJw_iXI98P9RJ9rq7vf8_d0/edit",
    gmpLink: "no",
    impuestosVariosLink:
      "https://docs.google.com/document/d/1Ugn6SRQS6Qp4tMb96GJaYgYfIJovq8Z5oYpLzQrzTZg/edit",
    ivaLink:
      "https://docs.google.com/document/d/1ILwZ_F_licuuoVQi-NzXYqrWDDHM5ABg6oxeKBViQgY/edit",
    monotributoLink:
      "https://docs.google.com/document/d/1v5cOdzh5tEgSM2ojbA-Lza7ArCJzyGbMjOGBU_Wb9eI/edit",
    previsionalLink:
      "https://docs.google.com/document/d/1nU5ipsDMQPj8sFp7WDEgREd0DHeCXq-KXwWMlOJ5UpM/edit",
    procedimientoLink:
      "https://docs.google.com/document/d/1eJC5jy2Fjfp02wH76fqZ7io2l-niL1EgQVXG8FCsNcY/edit",
  },
  year2021: {
    agipLink:
      "https://docs.google.com/document/d/17g-5gNU63HqxnlxzbGYLXdJyMEc3O-vUJqL3zc5tOcM/edit",
    arbaLink:
      "https://docs.google.com/document/d/1tSSLRAmZNMwvrHffKNvlbrC-MXNlZG-aSDjwQGSGWVA/edit",
    bienesPersonalesLink:
      "https://docs.google.com/document/d/1JbXINmnz-SM_6S4S5YSPQCcv8S_Ele4wLeRUhGj4Szk/edit",
    convenioMultilateralLink:
      "https://docs.google.com/document/d/1iKO7uPJgZ41c1SxSWxfP4vJjcQ3hvem1xpJes9bSN-E/edit",
    deInteresLink:
      "https://docs.google.com/document/d/1fditQ3NQUNQbdFmFw-7R9rd19DBWLbvzs-JaqKxOJ58/edit",
    gananciasLink:
      "https://docs.google.com/document/d/1vcK-vbUDB6RuEzALbr4jhyB5ppLz0utNAxuJaw4Uz8Q/edit",
    gmpLink: "no",
    impuestosVariosLink:
      "https://docs.google.com/document/d/1xBP-SNMPRdMOyTjXHX_9mrMXtpCfrzglQVmK0hU-rHQ/edit",
    ivaLink:
      "https://docs.google.com/document/d/1uDN2uxciJoe_ZXihji4jBbt0mE5DmZjqnKcDOtrYOzc/edit",
    monotributoLink:
      "https://docs.google.com/document/d/1OzKrUlaE08eNraPtvPdHvEnftUg7gyvibeFi0LPC1Y8/edit",
    previsionalLink:
      "https://docs.google.com/document/d/1M3N3ZRF7itNNwVmo76t1r-kJ7YIhw7kAv_LwldFnLLc/edit",
    procedimientoLink:
      "https://docs.google.com/document/d/1ZzdssVaqe1p5PT1eBJ3kZ6d0iBJtOdLu9_1rC9xiyMo/edit",
  },
  year2020: {
    agipLink:
      "https://docs.google.com/document/d/1Dm4gk3nZgpYK4Y7LaE42Zn6JGoeRuLFB54HnFQCY7hA/edit",
    arbaLink:
      "https://docs.google.com/document/d/104GMzLpXKcbv6eri1hYsVnEx5g3omW1bnTKAmSAzGEo/edit",
    bienesPersonalesLink:
      "https://docs.google.com/document/d/1W1ic8wozI_ine2oMMhgysorml71uc4PT3l4GDQDdljY/edit",
    convenioMultilateralLink:
      "https://docs.google.com/document/d/1xOww72cHZcn2U4NQMIVALxgOR6NISE6EFSUe0yY9O5Q/edit",
    deInteresLink:
      "https://docs.google.com/document/d/1DJ6L4wWjNy_lUyDk8Cx3YxlVJfsLDANQh0K_GKbK8As/edit",
    gananciasLink:
      "https://docs.google.com/document/d/1ty64fVAqrkmkdTwWwsdIj10BdecGZuJujhMdrNuMQM8/edit",
    impuestosVariosLink:
      "https://docs.google.com/document/d/1snbV-zzcvGhtFJG1kGnH2u_aqSb0pskiXMpp-tc8EEM/edit",
    ivaLink:
      "https://docs.google.com/document/d/1ISGLmU9h9FArK8Tu-_lcoWcGgfXpAdv7nB5ijP3fH7g/edit",
    monotributoLink:
      "https://docs.google.com/document/d/1uBQ2WbbktAgUCek5Ziy9YZyEkEOtxX-BHGBKzyAfy7k/edit",
    previsionalLink:
      "https://docs.google.com/document/d/1Ta3FYZDRqkSxYS03w4AtnlxELgb9hSO1f-ie_JYH8GE/edit",
    procedimientoLink:
      "https://docs.google.com/document/d/10xzkXhCIOdWrtnt8hQFiIS7mTDsnxk6907TLcQ9SvcU/edit",
  },
};

$("#seleccionaMesYear").on("change", function () {
  try {
    let mesExpo = document.getElementById("mesExpo");
    let yearExpo = document.getElementById("yearExpo");
    let year = document.getElementById("year").value;
    let mes = document.getElementById("mes").value;
    let mesYear = mes + year;
    let verNovedadesPublic = novedadesImpositivas[mesYear].public;
    mesExpo.innerText = $("#mes option:selected").text();
    yearExpo.innerText = $("#year option:selected").text();
    if (verNovedadesPublic == "no") {
      $("#verNovedades").prop("hidden", true);
    } else if (verNovedadesPublic == "si") {
      $("#verNovedades").prop("hidden", false);
    }
  } catch (error) {}
});

$("#verNovedades").on("click", function () {
  verNovedades();
});

$("#yearImpuestos").on("change", function () {
  let yearImpuestos = document.getElementById("yearImpuestos").value;
  if (yearImpuestos === "2027") {
    $("#agip").prop("hidden", false);
    $("#arba").prop("hidden", false);
    $("#bienesPersonales").prop("hidden", true);
    $("#convenioMultilateral").prop("hidden", true);
    $("#ganancias").prop("hidden", false);
    $("#gmp").prop("hidden", true);
    $("#impuestosVarios").prop("hidden", false);
    $("#iva").prop("hidden", false);
    $("#monotributo").prop("hidden", true);
    $("#previsional").prop("hidden", false);
    } else if (yearImpuestos === "2026") {
    $("#agip").prop("hidden", false);
    $("#arba").prop("hidden", false);
    $("#bienesPersonales").prop("hidden", false);
    $("#convenioMultilateral").prop("hidden", false);
    $("#ganancias").prop("hidden", false);
    $("#gmp").prop("hidden", true);
    $("#impuestosVarios").prop("hidden", false);
    $("#iva").prop("hidden", false);
    $("#monotributo").prop("hidden", true);
    $("#previsional").prop("hidden", false);
    } else if (yearImpuestos === "2025") {
    $("#agip").prop("hidden", false);
    $("#arba").prop("hidden", false);
    $("#bienesPersonales").prop("hidden", false);
    $("#convenioMultilateral").prop("hidden", false);
    $("#ganancias").prop("hidden", false);
    $("#gmp").prop("hidden", true);
    $("#impuestosVarios").prop("hidden", false);
    $("#iva").prop("hidden", false);
    $("#monotributo").prop("hidden", false);
    $("#previsional").prop("hidden", false);
  } else if (yearImpuestos === "2024") {
    $("#agip").prop("hidden", false);
    $("#arba").prop("hidden", false);
    $("#bienesPersonales").prop("hidden", false);
    $("#convenioMultilateral").prop("hidden", false);
    $("#ganancias").prop("hidden", true);
    $("#impuestosVarios").prop("hidden", false);
    $("#iva").prop("hidden", false);
    $("#previsional").prop("hidden", false);
  } else if (yearImpuestos === "2023") {
    $("#arba").prop("hidden", false);
    $("#bienesPersonales").prop("hidden", false);
    $("#convenioMultilateral").prop("hidden", false);
    $("#ganancias").prop("hidden", false);
    $("#impuestosVarios").prop("hidden", false);
    $("#iva").prop("hidden", false);
    $("#previsional").prop("hidden", false);
  } else if (yearImpuestos === "2022") {
    $("#arba").prop("hidden", false);
    $("#bienesPersonales").prop("hidden", false);
    $("#convenioMultilateral").prop("hidden", false);
    $("#ganancias").prop("hidden", false);
    $("#impuestosVarios").prop("hidden", false);
    $("#iva").prop("hidden", false);
    $("#previsional").prop("hidden", false);
  } else if (yearImpuestos === "2021") {
    $("#arba").prop("hidden", false);
    $("#bienesPersonales").prop("hidden", false);
    $("#convenioMultilateral").prop("hidden", false);
    $("#ganancias").prop("hidden", false);
    $("#impuestosVarios").prop("hidden", false);
    $("#iva").prop("hidden", false);
    $("#previsional").prop("hidden", false);
  } else if (yearImpuestos === "2020") {
    $("#arba").prop("hidden", false);
    $("#bienesPersonales").prop("hidden", false);
    $("#convenioMultilateral").prop("hidden", false);
    $("#ganancias").prop("hidden", false);
    $("#impuestosVarios").prop("hidden", false);
    $("#iva").prop("hidden", false);
    $("#previsional").prop("hidden", false);
  }
});

$("#agip").on("click", function () {
  let yearImpuestos = document.getElementById("yearImpuestos").value;
  if (yearImpuestos === "2027") {
    agip.onclick = window.open(impuestosNovedades.year2027.agipLink, "");
  } else if (yearImpuestos === "2026") {
    agip.onclick = window.open(impuestosNovedades.year2026.agipLink, "");
  } else if (yearImpuestos === "2025") {
    agip.onclick = window.open(impuestosNovedades.year2025.agipLink, "");
  } else if (yearImpuestos === "2024") {
    agip.onclick = window.open(impuestosNovedades.year2024.agipLink, "");
  } else if (yearImpuestos === "2023") {
    agip.onclick = window.open(impuestosNovedades.year2023.agipLink, "");
  } else if (yearImpuestos === "2022") {
    agip.onclick = window.open(impuestosNovedades.year2022.agipLink, "");
  } else if (yearImpuestos === "2021") {
    agip.onclick = window.open(impuestosNovedades.year2021.agipLink, "");
  } else if (yearImpuestos === "2020") {
    agip.onclick = window.open(impuestosNovedades.year2020.agipLink, "");
  } else if (yearImpuestos === "2019") {
    agip.onclick = window.open(impuestosNovedades.year2019.agipLink, "");
  } else if (yearImpuestos === "2018") {
    agip.onclick = window.open(impuestosNovedades.year2018.agipLink, "");
  } else if (yearImpuestos === "2017") {
    agip.onclick = window.open(impuestosNovedades.year2017.agipLink, "");
  }
});

$("#arba").on("click", function () {
  let yearImpuestos = document.getElementById("yearImpuestos").value;
  if (yearImpuestos === "2027") {
    arba.onclick = window.open(impuestosNovedades.year2027.arbaLink, "");
  } else if (yearImpuestos === "2026") {
    arba.onclick = window.open(impuestosNovedades.year2026.arbaLink, "");
  } else if (yearImpuestos === "2025") {
    arba.onclick = window.open(impuestosNovedades.year2025.arbaLink, "");
  } else if (yearImpuestos === "2024") {
    arba.onclick = window.open(impuestosNovedades.year2024.arbaLink, "");
  } else if (yearImpuestos === "2023") {
    arba.onclick = window.open(impuestosNovedades.year2023.arbaLink, "");
  } else if (yearImpuestos === "2022") {
    arba.onclick = window.open(impuestosNovedades.year2022.arbaLink, "");
  } else if (yearImpuestos === "2021") {
    arba.onclick = window.open(impuestosNovedades.year2021.arbaLink, "");
  } else if (yearImpuestos === "2020") {
    arba.onclick = window.open(impuestosNovedades.year2020.arbaLink, "");
  } else if (yearImpuestos === "2019") {
    arba.onclick = window.open(impuestosNovedades.year2019.arbaLink, "");
  } else if (yearImpuestos === "2018") {
    arba.onclick = window.open(impuestosNovedades.year2018.arbaLink, "");
  } else if (yearImpuestos === "2017") {
    arba.onclick = window.open(impuestosNovedades.year2017.arbaLink, "");
  }
});

$("#bienesPersonales").on("click", function () {
  let yearImpuestos = document.getElementById("yearImpuestos").value;
  if (yearImpuestos === "2027") {
    bienesPersonales.onclick = window.open(
      impuestosNovedades.year2027.bienesPersonalesLink,
      ""
    );
  } else if (yearImpuestos === "2026") {
    bienesPersonales.onclick = window.open(
      impuestosNovedades.year2026.bienesPersonalesLink,
      ""
    );
  } else if (yearImpuestos === "2025") {
    bienesPersonales.onclick = window.open(
      impuestosNovedades.year2025.bienesPersonalesLink,
      ""
    );
  } else if (yearImpuestos === "2024") {
    bienesPersonales.onclick = window.open(
      impuestosNovedades.year2024.bienesPersonalesLink,
      ""
    );
  } else if (yearImpuestos === "2023") {
    bienesPersonales.onclick = window.open(
      impuestosNovedades.year2023.bienesPersonalesLink,
      ""
    );
  } else if (yearImpuestos === "2022") {
    bienesPersonales.onclick = window.open(
      impuestosNovedades.year2022.bienesPersonalesLink,
      ""
    );
  } else if (yearImpuestos === "2021") {
    bienesPersonales.onclick = window.open(
      impuestosNovedades.year2021.bienesPersonalesLink,
      ""
    );
  } else if (yearImpuestos === "2020") {
    bienesPersonales.onclick = window.open(
      impuestosNovedades.year2020.bienesPersonalesLink,
      ""
    );
  } else if (yearImpuestos === "2019") {
    bienesPersonales.onclick = window.open(
      impuestosNovedades.year2019.bienesPersonalesLink,
      ""
    );
  } else if (yearImpuestos === "2018") {
    bienesPersonales.onclick = window.open(
      impuestosNovedades.year2018.bienesPersonalesLink,
      ""
    );
  } else if (yearImpuestos === "2017") {
    bienesPersonales.onclick = window.open(
      impuestosNovedades.year2017.bienesPersonalesLink,
      ""
    );
  }
});

$("#convenioMultilateral").on("click", function () {
  let yearImpuestos = document.getElementById("yearImpuestos").value;
  if (yearImpuestos === "2027") {
    convenioMultilateral.onclick = window.open(
      impuestosNovedades.year2027.convenioMultilateralLink,
      ""
    );
  } else if (yearImpuestos === "2026") {
    convenioMultilateral.onclick = window.open(
      impuestosNovedades.year2026.convenioMultilateralLink,
      ""
    );
  } else if (yearImpuestos === "2025") {
    convenioMultilateral.onclick = window.open(
      impuestosNovedades.year2025.convenioMultilateralLink,
      ""
    );
  } else if (yearImpuestos === "2024") {
    convenioMultilateral.onclick = window.open(
      impuestosNovedades.year2024.convenioMultilateralLink,
      ""
    );
  } else if (yearImpuestos === "2023") {
    convenioMultilateral.onclick = window.open(
      impuestosNovedades.year2023.convenioMultilateralLink,
      ""
    );
  } else if (yearImpuestos === "2022") {
    convenioMultilateral.onclick = window.open(
      impuestosNovedades.year2022.convenioMultilateralLink,
      ""
    );
  } else if (yearImpuestos === "2021") {
    convenioMultilateral.onclick = window.open(
      impuestosNovedades.year2021.convenioMultilateralLink,
      ""
    );
  } else if (yearImpuestos === "2020") {
    convenioMultilateral.onclick = window.open(
      impuestosNovedades.year2020.convenioMultilateralLink,
      ""
    );
  } else if (yearImpuestos === "2019") {
    convenioMultilateral.onclick = window.open(
      impuestosNovedades.year2019.convenioMultilateralLink,
      ""
    );
  } else if (yearImpuestos === "2018") {
    convenioMultilateral.onclick = window.open(
      impuestosNovedades.year2018.convenioMultilateralLink,
      ""
    );
  } else if (yearImpuestos === "2017") {
    convenioMultilateral.onclick = window.open(
      impuestosNovedades.year2017.convenioMultilateralLink,
      ""
    );
  }
});

$("#deInteres").on("click", function () {
  let yearImpuestos = document.getElementById("yearImpuestos").value;
  if (yearImpuestos === "2027") {
    deInteres.onclick = window.open(
      impuestosNovedades.year2027.deInteresLink,
      ""
    );
  } else if (yearImpuestos === "2026") {
    deInteres.onclick = window.open(
      impuestosNovedades.year2026.deInteresLink,
      ""
    );
  } else if (yearImpuestos === "2025") {
    deInteres.onclick = window.open(
      impuestosNovedades.year2025.deInteresLink,
      ""
    );
  } else if (yearImpuestos === "2024") {
    deInteres.onclick = window.open(
      impuestosNovedades.year2024.deInteresLink,
      ""
    );
  } else if (yearImpuestos === "2023") {
    deInteres.onclick = window.open(
      impuestosNovedades.year2023.deInteresLink,
      ""
    );
  } else if (yearImpuestos === "2022") {
    deInteres.onclick = window.open(
      impuestosNovedades.year2022.deInteresLink,
      ""
    );
  } else if (yearImpuestos === "2021") {
    deInteres.onclick = window.open(
      impuestosNovedades.year2021.deInteresLink,
      ""
    );
  } else if (yearImpuestos === "2020") {
    deInteres.onclick = window.open(
      impuestosNovedades.year2020.deInteresLink,
      ""
    );
  } else if (yearImpuestos === "2019") {
    deInteres.onclick = window.open(
      impuestosNovedades.year2019.deInteresLink,
      ""
    );
  } else if (yearImpuestos === "2018") {
    deInteres.onclick = window.open(
      impuestosNovedades.year2018.deInteresLink,
      ""
    );
  } else if (yearImpuestos === "2017") {
    deInteres.onclick = window.open(
      impuestosNovedades.year2017.deInteresLink,
      ""
    );
  }
});

$("#ganancias").on("click", function () {
  let yearImpuestos = document.getElementById("yearImpuestos").value;
  if (yearImpuestos === "2027") {
    ganancias.onclick = window.open(
      impuestosNovedades.year2027.gananciasLink,
      ""
    );
  } else if (yearImpuestos === "2026") {
    ganancias.onclick = window.open(
      impuestosNovedades.year2026.gananciasLink,
      ""
    );
  } else if (yearImpuestos === "2025") {
    ganancias.onclick = window.open(
      impuestosNovedades.year2025.gananciasLink,
      ""
    );
  } else if (yearImpuestos === "2024") {
    ganancias.onclick = window.open(
      impuestosNovedades.year2024.gananciasLink,
      ""
    );
  } else if (yearImpuestos === "2023") {
    ganancias.onclick = window.open(
      impuestosNovedades.year2023.gananciasLink,
      ""
    );
  } else if (yearImpuestos === "2022") {
    ganancias.onclick = window.open(
      impuestosNovedades.year2022.gananciasLink,
      ""
    );
  } else if (yearImpuestos === "2021") {
    ganancias.onclick = window.open(
      impuestosNovedades.year2021.gananciasLink,
      ""
    );
  } else if (yearImpuestos === "2020") {
    ganancias.onclick = window.open(
      impuestosNovedades.year2020.gananciasLink,
      ""
    );
  } else if (yearImpuestos === "2019") {
    ganancias.onclick = window.open(
      impuestosNovedades.year2019.gananciasLink,
      ""
    );
  } else if (yearImpuestos === "2018") {
    ganancias.onclick = window.open(
      impuestosNovedades.year2018.gananciasLink,
      ""
    );
  } else if (yearImpuestos === "2017") {
    ganancias.onclick = window.open(
      impuestosNovedades.year2017.gananciasLink,
      ""
    );
  }
});

$("#gmp").on("click", function () {
  let yearImpuestos = document.getElementById("yearImpuestos").value;
  if (yearImpuestos === "2019") {
    gmp.onclick = window.open(impuestosNovedades.year2019.gmpLink, "");
  } else if (yearImpuestos === "2018") {
    gmp.onclick = window.open(impuestosNovedades.year2018.gmpLink, "");
  } else if (yearImpuestos === "2017") {
    gmp.onclick = window.open(impuestosNovedades.year2017.gmpLink, "");
  }
});

$("#impuestosVarios").on("click", function () {
  let yearImpuestos = document.getElementById("yearImpuestos").value;
  if (yearImpuestos === "2027") {
    impuestosVarios.onclick = window.open(
      impuestosNovedades.year2027.impuestosVariosLink,
      ""
    );
  } else if (yearImpuestos === "2026") {
    impuestosVarios.onclick = window.open(
      impuestosNovedades.year2026.impuestosVariosLink,
      ""
    );
  } else if (yearImpuestos === "2025") {
    impuestosVarios.onclick = window.open(
      impuestosNovedades.year2025.impuestosVariosLink,
      ""
    );
  } else if (yearImpuestos === "2024") {
    impuestosVarios.onclick = window.open(
      impuestosNovedades.year2024.impuestosVariosLink,
      ""
    );
  } else if (yearImpuestos === "2023") {
    impuestosVarios.onclick = window.open(
      impuestosNovedades.year2023.impuestosVariosLink,
      ""
    );
  } else if (yearImpuestos === "2022") {
    impuestosVarios.onclick = window.open(
      impuestosNovedades.year2022.impuestosVariosLink,
      ""
    );
  } else if (yearImpuestos === "2021") {
    impuestosVarios.onclick = window.open(
      impuestosNovedades.year2021.impuestosVariosLink,
      ""
    );
  } else if (yearImpuestos === "2020") {
    impuestosVarios.onclick = window.open(
      impuestosNovedades.year2020.impuestosVariosLink,
      ""
    );
  } else if (yearImpuestos === "2019") {
    impuestosVarios.onclick = window.open(
      impuestosNovedades.year2019.impuestosVariosLink,
      ""
    );
  } else if (yearImpuestos === "2018") {
    impuestosVarios.onclick = window.open(
      impuestosNovedades.year2018.impuestosVariosLink,
      ""
    );
  } else if (yearImpuestos === "2017") {
    impuestosVarios.onclick = window.open(
      impuestosNovedades.year2017.impuestosVariosLink,
      ""
    );
  }
});

$("#iva").on("click", function () {
  let yearImpuestos = document.getElementById("yearImpuestos").value;
  if (yearImpuestos === "2027") {
    iva.onclick = window.open(impuestosNovedades.year2027.ivaLink, "");
  } else if (yearImpuestos === "2026") {
    iva.onclick = window.open(impuestosNovedades.year2026.ivaLink, "");
  } else if (yearImpuestos === "2025") {
    iva.onclick = window.open(impuestosNovedades.year2025.ivaLink, "");
  } else if (yearImpuestos === "2024") {
    iva.onclick = window.open(impuestosNovedades.year2024.ivaLink, "");
  } else if (yearImpuestos === "2024") {
    iva.onclick = window.open(impuestosNovedades.year2023.ivaLink, "");
  } else if (yearImpuestos === "2022") {
    iva.onclick = window.open(impuestosNovedades.year2022.ivaLink, "");
  } else if (yearImpuestos === "2021") {
    iva.onclick = window.open(impuestosNovedades.year2021.ivaLink, "");
  } else if (yearImpuestos === "2020") {
    iva.onclick = window.open(impuestosNovedades.year2020.ivaLink, "");
  } else if (yearImpuestos === "2019") {
    iva.onclick = window.open(impuestosNovedades.year2019.ivaLink, "");
  } else if (yearImpuestos === "2018") {
    iva.onclick = window.open(impuestosNovedades.year2018.ivaLink, "");
  } else if (yearImpuestos === "2017") {
    iva.onclick = window.open(impuestosNovedades.year2017.ivaLink, "");
  }
});

$("#monotributo").on("click", function () {
  let yearImpuestos = document.getElementById("yearImpuestos").value;
  if (yearImpuestos === "2027") {
    monotributo.onclick = window.open(
      impuestosNovedades.year2027.monotributoLink,
      ""
    );
  } else if (yearImpuestos === "2026") {
    monotributo.onclick = window.open(
      impuestosNovedades.year2026.monotributoLink,
      ""
    );
  } else if (yearImpuestos === "2025") {
    monotributo.onclick = window.open(
      impuestosNovedades.year2025.monotributoLink,
      ""
    );
  } else if (yearImpuestos === "2024") {
    monotributo.onclick = window.open(
      impuestosNovedades.year2024.monotributoLink,
      ""
    );
  } else if (yearImpuestos === "2023") {
    monotributo.onclick = window.open(
      impuestosNovedades.year2023.monotributoLink,
      ""
    );
  } else if (yearImpuestos === "2022") {
    monotributo.onclick = window.open(
      impuestosNovedades.year2022.monotributoLink,
      ""
    );
  } else if (yearImpuestos === "2021") {
    monotributo.onclick = window.open(
      impuestosNovedades.year2021.monotributoLink,
      ""
    );
  } else if (yearImpuestos === "2020") {
    monotributo.onclick = window.open(
      impuestosNovedades.year2020.monotributoLink,
      ""
    );
  } else if (yearImpuestos === "2019") {
    monotributo.onclick = window.open(
      impuestosNovedades.year2019.monotributoLink,
      ""
    );
  } else if (yearImpuestos === "2018") {
    monotributo.onclick = window.open(
      impuestosNovedades.year2018.monotributoLink,
      ""
    );
  } else if (yearImpuestos === "2017") {
    monotributo.onclick = window.open(
      impuestosNovedades.year2017.monotributoLink,
      ""
    );
  }
});

$("#previsional").on("click", function () {
  let yearImpuestos = document.getElementById("yearImpuestos").value;
  if (yearImpuestos === "2027") {
    previsional.onclick = window.open(
      impuestosNovedades.year2027.previsionalLink,
      ""
    );
  } else if (yearImpuestos === "2026") {
    previsional.onclick = window.open(
      impuestosNovedades.year2026.previsionalLink,
      ""
    );
  } else if (yearImpuestos === "2025") {
    previsional.onclick = window.open(
      impuestosNovedades.year2025.previsionalLink,
      ""
    );
  } else if (yearImpuestos === "2024") {
    previsional.onclick = window.open(
      impuestosNovedades.year2024.previsionalLink,
      ""
    );
  } else if (yearImpuestos === "2023") {
    previsional.onclick = window.open(
      impuestosNovedades.year2023.previsionalLink,
      ""
    );
  } else if (yearImpuestos === "2022") {
    previsional.onclick = window.open(
      impuestosNovedades.year2022.previsionalLink,
      ""
    );
  } else if (yearImpuestos === "2021") {
    previsional.onclick = window.open(
      impuestosNovedades.year2021.previsionalLink,
      ""
    );
  } else if (yearImpuestos === "2020") {
    previsional.onclick = window.open(
      impuestosNovedades.year2020.previsionalLink,
      ""
    );
  } else if (yearImpuestos === "2019") {
    previsional.onclick = window.open(
      impuestosNovedades.year2019.previsionalLink,
      ""
    );
  } else if (yearImpuestos === "2018") {
    previsional.onclick = window.open(
      impuestosNovedades.year2018.previsionalLink,
      ""
    );
  } else if (yearImpuestos === "2017") {
    previsional.onclick = window.open(
      impuestosNovedades.year2017.previsionalLink,
      ""
    );
  }
});

$("#procedimiento").on("click", function () {
  let yearImpuestos = document.getElementById("yearImpuestos").value;
  if (yearImpuestos === "2027") {
    procedimiento.onclick = window.open(
      impuestosNovedades.year2027.procedimientoLink,
      ""
    );
  } else if (yearImpuestos === "2026") {
    procedimiento.onclick = window.open(
      impuestosNovedades.year2026.procedimientoLink,
      ""
    );
  } else if (yearImpuestos === "2025") {
    procedimiento.onclick = window.open(
      impuestosNovedades.year2025.procedimientoLink,
      ""
    );
  } else if (yearImpuestos === "2024") {
    procedimiento.onclick = window.open(
      impuestosNovedades.year2024.procedimientoLink,
      ""
    );
  } else if (yearImpuestos === "2023") {
    procedimiento.onclick = window.open(
      impuestosNovedades.year2023.procedimientoLink,
      ""
    );
  } else if (yearImpuestos === "2022") {
    procedimiento.onclick = window.open(
      impuestosNovedades.year2022.procedimientoLink,
      ""
    );
  } else if (yearImpuestos === "2021") {
    procedimiento.onclick = window.open(
      impuestosNovedades.year2021.procedimientoLink,
      ""
    );
  } else if (yearImpuestos === "2020") {
    procedimiento.onclick = window.open(
      impuestosNovedades.year2020.procedimientoLink,
      ""
    );
  } else if (yearImpuestos === "2019") {
    procedimiento.onclick = window.open(
      impuestosNovedades.year2019.procedimientoLink,
      ""
    );
  } else if (yearImpuestos === "2018") {
    procedimiento.onclick = window.open(
      impuestosNovedades.year2018.procedimientoLink,
      ""
    );
  } else if (yearImpuestos === "2017") {
    procedimiento.onclick = window.open(
      impuestosNovedades.year2017.procedimientoLink,
      ""
    );
  }
});

$("#ultimaNovedades").on("click", function () {
  window.open(
    "https://docs.google.com/document/d/1jg1lnEDu_jasa2ROH2ZxoIpUP9IWjSgXnGzrYqhB-lw/edit?tab=t.0",
    ""
  );
});