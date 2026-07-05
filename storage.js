class Storage {
    constructor() {
        this.city;
        this.unit;
        this.defaultCity = 'New York'; // Matches your sample output requirement
        this.defaultUnit = 'celsius';
    }

    getLocationData() {
        if (localStorage.getItem('city') === null) {
            this.city = this.defaultCity;
        } else {
            this.city = localStorage.getItem('city');
        }
        return this.city;
    }

    setLocationData(city) {
        localStorage.setItem('city', city);
    }

    getUnitData() {
        if (localStorage.getItem('unit') === null) {
            this.unit = this.defaultUnit;
        } else {
            this.unit = localStorage.getItem('unit');
        }
        return this.unit;
    }

    setUnitData(unit) {
        localStorage.setItem('unit', unit);
    }
}