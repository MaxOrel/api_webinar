#!/bin/bash

echo "======================================================"
echo "Заполнение баз данных для REST, GraphQL и SOAP API"
echo "======================================================"

echo ""
echo "1. Заполнение базы данных REST API..."
echo "------------------------------------------------------"
cd REST && npm run seed

echo ""
echo "2. Заполнение базы данных GraphQL API..."
echo "------------------------------------------------------"
cd ../GraphQL && npm run seed

echo ""
echo "3. Заполнение базы данных SOAP API..."
echo "------------------------------------------------------"
cd ../SOAP && npm run seed

cd ..

echo ""
echo "======================================================"
echo "✓ Все три базы данных успешно заполнены!"
echo "======================================================"
echo ""
echo "Теперь вы можете запустить:"
echo "  REST API:    cd REST && npm run dev       (port 3005)"
echo "  GraphQL API: cd GraphQL && npm run dev    (port 4000)"
echo "  SOAP API:    cd SOAP && npm run dev       (port 3006)"
echo "  Frontend:    cd FRONTED_REST && npm run dev (port 3000)"
