<script setup lang="ts">
import type tables from './tables.json';
defineProps<{ table: (typeof tables)[number] }>();
</script>

<template>
    <table class="pt num" :aria-label="table.label">
        <thead>
            <tr>
                <th v-for="(name, col) in table.columns" :key="name" scope="col" :style="{ width: col ? table.width : table.firstWidth }">
                    <span v-if="col && table.nowrapColumns" style="white-space: nowrap"
                        ><template v-if="name.includes('–')">{{ name.split('–')[0] }}–<wbr >{{ name.split('–')[1] }}</template
                        ><template v-else>{{ name }}</template></span
                    >
                    <template v-else>{{ name }}</template>
                </th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="(row, index) in table.rows" :key="index">
                <th v-if="row.length === 1" scope="rowgroup" class="gh" :colspan="table.columns.length">{{ row[0] }}</th>
                <template v-else>
                    <th scope="row">
                        <span v-if="table.nowrapRows" style="white-space: nowrap">{{ row[0] }}</span>
                        <template v-else>{{ row[0] }}</template>
                    </th>
                    <td v-for="(value, i) in row.slice(1)" :key="i" :class="{ unavailable: table.mutedDashes && value === '–' }">{{ value }}</td>
                </template>
            </tr>
        </tbody>
    </table>
</template>
