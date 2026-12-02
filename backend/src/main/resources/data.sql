MERGE INTO movie (
    id,
    description,
    genre,
    poster_url,
    rating,
    status,
    title,
    trailer_url,
    visible
)
KEY(id)
VALUES
(1,'A new chapter in the Resident Evil franchise following a new story of survival against a terrifying outbreak.','Action','https://image.tmdb.org/t/p/original/i7UyjfPio0VFHB9rBUZSFyhOoM8.jpg','R','Currently Running','Resident Evil','https://www.youtube.com/embed/mNd1gb19A-c',TRUE),
(2,'An action adventure crime story starring Ethan Hawke and Russell Crowe.','Action','https://image.tmdb.org/t/p/original/8i5iZV50CoEtmDCFM7RSxCkpE8h.jpg','R','Currently Running','The Weight','https://www.youtube.com/embed/7YpuMymmiJ8',TRUE),
(3,'A mysterious and dangerous story combining action, drama, and horror.','Action','https://image.tmdb.org/t/p/original/1n37BJchWHLiSYQkuFxe5KjB951.jpg','R','Currently Running','Hope','https://www.youtube.com/embed/0Q4v7IKWO_E',TRUE),
(4,'The next chapter of the magical story featuring Sandra Bullock and Nicole Kidman.','Fantasy','https://image.tmdb.org/t/p/original/ogwQOLbCfncjvBhFb5l0OmQH8KC.jpg','PG-13','Currently Running','Practical Magic 2','https://www.youtube.com/embed/Ho10_4IX1jE',TRUE),
(5,'An action comedy thriller starring Alan Ritchson and Owen Wilson.','Action','https://image.tmdb.org/t/p/original/yBKMAIj7clP42UkFejhGDBBoTpb.jpg','PG-13','Currently Running','Runner','https://www.youtube.com/embed/iarSF_4epRg?si=wbp3FvSF5kz1yPg0',TRUE),
(6,'An action adventure thriller starring Brad Pitt, J.K. Simmons, and Anna Lambe.','Action','https://image.tmdb.org/t/p/original/1ApfSA8JTqeha3GTFEY8syV4auq.jpg','PG-13','Coming Soon','Heart of the Beast','https://www.youtube.com/embed/JFQcDFhNh4o',TRUE),
(7,'A new action drama based on the Street Fighter franchise, starring Jason Momoa and Noah Centineo.','Action','https://image.tmdb.org/t/p/original/utKzCSCz2HtXwcDGfWLj2IHhSob.jpg','PG-13','Coming Soon','Street Fighter','https://www.youtube.com/embed/Xt4X4FvXk2A',TRUE),
(8,'A new adaptation of the classic romantic drama starring Daisy Edgar-Jones and Esmé Creed-Miles.','Drama','https://image.tmdb.org/t/p/original/czsyPHosFNbh4PPqXfqWu1aBXnA.jpg','PG-13','Coming Soon','Sense and Sensibility','https://www.youtube.com/embed/mcrwcvad84U',TRUE),
(9,'A comedy drama starring Tom Cruise, Riz Ahmed, and John Goodman.','Drama','https://image.tmdb.org/t/p/original/1ATXKrIPJyKNwnJ6lcG088Sa6zi.jpg','PG-13','Coming Soon','Digger','https://www.youtube.com/embed/job8V254NAE',TRUE),
(10,'The next Avengers adventure featuring Robert Downey Jr., Pedro Pascal, Chris Hemsworth, and Vanessa Kirby.','Action','https://image.tmdb.org/t/p/original/jzPwsojjFStf5lR5Nm07w2hH56G.jpg','PG-13','Coming Soon','Avengers: Doomsday','https://www.youtube.com/embed/irVNGjRFZGk',TRUE);


-- Additional Sci-Fi Movies

INSERT INTO movie (
    id, description, genre, poster_url,
    rating, status, title, trailer_url, visible
)
SELECT
    12,
    'A former NASA pilot joins a dangerous mission through a wormhole to find a new home for humanity as Earth becomes increasingly uninhabitable.',
    'Sci-Fi',
    'https://image.tmdb.org/t/p/original/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    'PG-13',
    'Currently Running',
    'Interstellar',
    'https://www.youtube.com/embed/z-LXHh6cj2Q',
    TRUE
WHERE NOT EXISTS (SELECT 1 FROM movie WHERE id = 12);

INSERT INTO movie (
    id, description, genre, poster_url,
    rating, status, title, trailer_url, visible
)
SELECT
    13,
    'A linguist is recruited by the military to communicate with mysterious extraterrestrial visitors and prevent a global conflict.',
    'Sci-Fi',
    'https://image.tmdb.org/t/p/original/x2FJsf1ElAgr63Y3PNPtJrcmpoe.jpg',
    'PG-13',
    'Currently Running',
    'Arrival',
    'https://www.youtube.com/embed/tFMo3UJ4B4g',
    TRUE
WHERE NOT EXISTS (SELECT 1 FROM movie WHERE id = 13);

INSERT INTO movie (
    id, description, genre, poster_url,
    rating, status, title, trailer_url, visible
)
SELECT
    14,
    'An astronaut stranded on Mars must rely on science and ingenuity to survive while NASA attempts to bring him home.',
    'Sci-Fi',
    'https://image.tmdb.org/t/p/original/sGz80DpcdpYWl5aKM0wIA2C90rc.jpg',
    'PG-13',
    'Coming Soon',
    'The Martian',
    'https://www.youtube.com/embed/ej3ioOneTy8',
    TRUE
WHERE NOT EXISTS (SELECT 1 FROM movie WHERE id = 14);

INSERT INTO movie (
    id, description, genre, poster_url,
    rating, status, title, trailer_url, visible
)
SELECT
    15,
    'A young blade runner uncovers a dangerous secret that leads him to search for a former officer who disappeared decades earlier.',
    'Sci-Fi',
    'https://image.tmdb.org/t/p/original/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg',
    'R',
    'Coming Soon',
    'Blade Runner 2049',
    'https://www.youtube.com/embed/gCcx85zbxz4',
    TRUE
WHERE NOT EXISTS (SELECT 1 FROM movie WHERE id = 15);


-- Additional Horror Movies

INSERT INTO movie (
    id, description, genre, poster_url,
    rating, status, title, trailer_url, visible
)
SELECT
    16,
    'Paranormal investigators Ed and Lorraine Warren help a family experiencing terrifying supernatural events in their farmhouse.',
    'Horror',
    'https://image.tmdb.org/t/p/original/wVYREutTvI2tmxr6ujrHT704wGF.jpg',
    'R',
    'Currently Running',
    'The Conjuring',
    'https://www.youtube.com/embed/k10ETZ41q5o',
    TRUE
WHERE NOT EXISTS (SELECT 1 FROM movie WHERE id = 16);

INSERT INTO movie (
    id, description, genre, poster_url,
    rating, status, title, trailer_url, visible
)
SELECT
    17,
    'A family attempts to protect their son from supernatural forces after he falls into a mysterious coma.',
    'Horror',
    'https://image.tmdb.org/t/p/original/tmlDFIUpGRKiuWm9Ixc6CYDk4y0.jpg',
    'PG-13',
    'Currently Running',
    'Insidious',
    'https://www.youtube.com/embed/zuZnRUcoWos',
    TRUE
WHERE NOT EXISTS (SELECT 1 FROM movie WHERE id = 17);

INSERT INTO movie (
    id, description, genre, poster_url,
    rating, status, title, trailer_url, visible
)
SELECT
    18,
    'A family struggles to survive in a world inhabited by deadly creatures that hunt using sound.',
    'Horror',
    'https://image.tmdb.org/t/p/original/nAU74GmpUk7t5iklEp3bufwDq4n.jpg',
    'PG-13',
    'Coming Soon',
    'A Quiet Place',
    'https://www.youtube.com/embed/WR7cc5t7tv8',
    TRUE
WHERE NOT EXISTS (SELECT 1 FROM movie WHERE id = 18);


-- Additional Romance Movies

INSERT INTO movie (
    id, description, genre, poster_url,
    rating, status, title, trailer_url, visible
)
SELECT
    19,
    'Two young lovers from different social backgrounds struggle to maintain their relationship despite family opposition and years of separation.',
    'Romance',
    'https://image.tmdb.org/t/p/original/qom1SZSENdmHFNZBXbtJAU0WTlC.jpg',
    'PG-13',
    'Currently Running',
    'The Notebook',
    'https://www.youtube.com/embed/FC6biTjEyZw',
    TRUE
WHERE NOT EXISTS (SELECT 1 FROM movie WHERE id = 19);

INSERT INTO movie (
    id, description, genre, poster_url,
    rating, status, title, trailer_url, visible
)
SELECT
    20,
    'An aspiring actress and a jazz musician fall in love in Los Angeles while pursuing their dreams and navigating the challenges of their careers.',
    'Romance',
    'https://image.tmdb.org/t/p/original/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg',
    'PG-13',
    'Currently Running',
    'La La Land',
    'https://www.youtube.com/embed/0pdqf4P9MB8',
    TRUE
WHERE NOT EXISTS (SELECT 1 FROM movie WHERE id = 20);

INSERT INTO movie (
    id, description, genre, poster_url,
    rating, status, title, trailer_url, visible
)
SELECT
    21,
    'Elizabeth Bennet and Mr. Darcy must overcome their prejudices, misunderstandings, and social expectations as they develop feelings for each other.',
    'Romance',
    'https://image.tmdb.org/t/p/original/sGjIvtVvTlWnia2zfJfHz81pZ9Q.jpg',
    'PG',
    'Coming Soon',
    'Pride & Prejudice',
    'https://www.youtube.com/embed/Ur_DIHs92NM',
    TRUE
WHERE NOT EXISTS (SELECT 1 FROM movie WHERE id = 21);


-- Additional Comedy Movies

INSERT INTO movie (
    id, description, genre, poster_url,
    rating, status, title, trailer_url, visible
)
SELECT
    22,
    'A teenager enters public high school for the first time and becomes involved with a popular clique known as the Plastics.',
    'Comedy',
    'https://image.tmdb.org/t/p/original/fXm3YKXAEjx7d2tIWDg9TfRZtsU.jpg',
    'PG-13',
    'Currently Running',
    'Mean Girls',
    'https://www.youtube.com/embed/oDU84nmSDZY',
    TRUE
WHERE NOT EXISTS (SELECT 1 FROM movie WHERE id = 22);

INSERT INTO movie (
    id, description, genre, poster_url,
    rating, status, title, trailer_url, visible
)
SELECT
    23,
    'Two high school best friends experience a chaotic night of misadventures as they prepare for graduation and their transition to college.',
    'Comedy',
    'https://image.tmdb.org/t/p/original/ek8e8txUyUwd2BNqj6lFEerJfbq.jpg',
    'R',
    'Currently Running',
    'Superbad',
    'https://www.youtube.com/embed/LvKvus3vCEY',
    TRUE
WHERE NOT EXISTS (SELECT 1 FROM movie WHERE id = 23);

INSERT INTO movie (
    id, description, genre, poster_url,
    rating, status, title, trailer_url, visible
)
SELECT
    24,
    'Three friends wake up after a wild bachelor party in Las Vegas with no memory of the previous night and must find their missing friend before his wedding.',
    'Comedy',
    'https://image.tmdb.org/t/p/original/uluhlXubGu1VxU63X9VHCLWDAYP.jpg',
    'R',
    'Coming Soon',
    'The Hangover',
    'https://www.youtube.com/embed/tcdUhdOlz9M',
    TRUE
WHERE NOT EXISTS (SELECT 1 FROM movie WHERE id = 24);


-- Additional Animation, Thriller, and Adventure Movies

INSERT INTO movie (
    id, description, genre, poster_url,
    rating, status, title, trailer_url, visible
)
SELECT
    25,
    'A young aspiring musician named Miguel travels to the Land of the Dead, where he discovers the truth behind his family history and their connection to music.',
    'Animation',
    'https://image.tmdb.org/t/p/original/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg',
    'PG',
    'Currently Running',
    'Coco',
    'https://www.youtube.com/embed/Rvr68u6k5sI',
    TRUE
WHERE NOT EXISTS (SELECT 1 FROM movie WHERE id = 25);

INSERT INTO movie (
    id, description, genre, poster_url,
    rating, status, title, trailer_url, visible
)
SELECT
    26,
    'When his wife mysteriously disappears, a man becomes the focus of an intense investigation that exposes secrets about their marriage.',
    'Thriller',
    'https://image.tmdb.org/t/p/original/ts996lKsxvjkO2yiYG0ht4qAicO.jpg',
    'R',
    'Currently Running',
    'Gone Girl',
    'https://www.youtube.com/embed/2-_-1nJf8Vg',
    TRUE
WHERE NOT EXISTS (SELECT 1 FROM movie WHERE id = 26);

INSERT INTO movie (
    id, description, genre, poster_url,
    rating, status, title, trailer_url, visible
)
SELECT
    27,
    'Scientists visit an ambitious theme park populated by genetically recreated dinosaurs, but a security failure turns their adventure into a struggle for survival.',
    'Adventure',
    'https://image.tmdb.org/t/p/original/oU7Oq2kFAAlGqbU4VoAE36g4hoI.jpg',
    'PG-13',
    'Coming Soon',
    'Jurassic Park',
    'https://www.youtube.com/embed/lc0UehYemQA',
    TRUE
WHERE NOT EXISTS (SELECT 1 FROM movie WHERE id = 27);


-- Additional Biography, Crime, Documentary, and Family Movies

INSERT INTO movie (
    id, description, genre, poster_url,
    rating, status, title, trailer_url, visible
)
SELECT
    28,
    'Mathematician Alan Turing leads a team of codebreakers attempting to decipher German encrypted communications during World War II.',
    'Biography',
    'https://image.tmdb.org/t/p/original/zSqJ1qFq8NXFfi7JeIYMlzyR0dx.jpg',
    'PG-13',
    'Currently Running',
    'The Imitation Game',
    'https://www.youtube.com/embed/nuPZUUED5uk',
    TRUE
WHERE NOT EXISTS (SELECT 1 FROM movie WHERE id = 28);

INSERT INTO movie (
    id, description, genre, poster_url,
    rating, status, title, trailer_url, visible
)
SELECT
    29,
    'The youngest son of a powerful organized crime family reluctantly becomes involved in the family business and its struggle for power.',
    'Crime',
    'https://image.tmdb.org/t/p/original/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
    'R',
    'Currently Running',
    'The Godfather',
    'https://www.youtube.com/embed/UaVTIH8mujA',
    TRUE
WHERE NOT EXISTS (SELECT 1 FROM movie WHERE id = 29);

INSERT INTO movie (
    id, description, genre, poster_url,
    rating, status, title, trailer_url, visible
)
SELECT
    30,
    'A documentary following professional climber Alex Honnold as he prepares to climb El Capitan in Yosemite National Park without ropes.',
    'Documentary',
    'https://image.tmdb.org/t/p/original/v4QfYZMACODlWul9doN9RxE99ag.jpg',
    'PG-13',
    'Coming Soon',
    'Free Solo',
    'https://www.youtube.com/embed/urRVZ4SW7WU',
    TRUE
WHERE NOT EXISTS (SELECT 1 FROM movie WHERE id = 30);

INSERT INTO movie (
    id, description, genre, poster_url,
    rating, status, title, trailer_url, visible
)
SELECT
    31,
    'Paddington takes on a series of jobs to purchase a special birthday gift for his Aunt Lucy, only for the gift to be stolen.',
    'Family',
    'https://image.tmdb.org/t/p/original/1OJ9vkD5xPt3skC6KguyXAgagRZ.jpg',
    'PG',
    'Currently Running',
    'Paddington 2',
    'https://www.youtube.com/embed/sw7RElt-SvE',
    TRUE
WHERE NOT EXISTS (SELECT 1 FROM movie WHERE id = 31);


-- Additional History, Musical, Mystery, and War Movies

INSERT INTO movie (
    id, description, genre, poster_url,
    rating, status, title, trailer_url, visible
)
SELECT
    32,
    'President Abraham Lincoln struggles to secure the passage of the Thirteenth Amendment while attempting to bring the American Civil War to an end.',
    'History',
    'https://amblin.com/wp-content/uploads/2018/09/lincoln_2012_poster_1.jpg',
    'PG-13',
    'Coming Soon',
    'Lincoln',
    'https://www.youtube.com/embed/KJVuqYkI2jQ',
    TRUE
WHERE NOT EXISTS (SELECT 1 FROM movie WHERE id = 32);

INSERT INTO movie (
    id, description, genre, poster_url,
    rating, status, title, trailer_url, visible
)
SELECT
    33,
    'An ambitious entertainer named P.T. Barnum creates a spectacular show celebrating extraordinary performers and their unique talents.',
    'Musical',
    'https://image.tmdb.org/t/p/original/b9CeobiihCx1uG1tpw8hXmpi7nm.jpg',
    'PG',
    'Currently Running',
    'The Greatest Showman',
    'https://www.youtube.com/embed/AXCTMGYUg9A',
    TRUE
WHERE NOT EXISTS (SELECT 1 FROM movie WHERE id = 33);

INSERT INTO movie (
    id, description, genre, poster_url,
    rating, status, title, trailer_url, visible
)
SELECT
    34,
    'A detective investigates the mysterious death of a wealthy crime novelist and uncovers secrets within his dysfunctional family.',
    'Mystery',
    'https://image.tmdb.org/t/p/original/pThyQovXQrw2m0s9x82twj48Jq4.jpg',
    'PG-13',
    'Currently Running',
    'Knives Out',
    'https://www.youtube.com/embed/qGqiHJTsRkQ',
    TRUE
WHERE NOT EXISTS (SELECT 1 FROM movie WHERE id = 34);

INSERT INTO movie (
    id, description, genre, poster_url,
    rating, status, title, trailer_url, visible
)
SELECT
    35,
    'Two British soldiers during World War I undertake a dangerous mission to deliver a message that could save hundreds of lives.',
    'War',
    'https://image.tmdb.org/t/p/original/iZf0KyrE25z1sage4SYFLCCrMi9.jpg',
    'R',
    'Coming Soon',
    '1917',
    'https://www.youtube.com/embed/gZjQROMAh_s',
    TRUE
WHERE NOT EXISTS (SELECT 1 FROM movie WHERE id = 35);


MERGE INTO showroom (
    id,
    name,
    rows,
    seats_per_row
)
KEY(id)
VALUES
(1, 'Showroom 1', 5, 8),
(2, 'Showroom 2', 6, 10),
(3, 'Showroom 3', 7, 12);

ALTER TABLE movie
ALTER COLUMN id RESTART WITH (
    SELECT GREATEST(100, COALESCE(MAX(id), 0) + 1)
    FROM movie
);
-- Seed showtimes for currently running movies
INSERT INTO showtime (movie_id, showroom_id, show_date, show_time)
SELECT v.movie_id, v.showroom_id, v.show_date, v.show_time
FROM (VALUES

    -- Resident Evil
    (1, 1, DATE '2026-12-05', TIME '12:00:00'),
    (1, 2, DATE '2026-12-06', TIME '16:00:00'),
    (1, 3, DATE '2026-12-07', TIME '20:00:00'),

    -- The Weight
    (2, 2, DATE '2026-12-05', TIME '12:00:00'),
    (2, 3, DATE '2026-12-06', TIME '16:00:00'),
    (2, 1, DATE '2026-12-07', TIME '20:00:00'),

    -- Hope
    (3, 3, DATE '2026-12-05', TIME '12:00:00'),
    (3, 1, DATE '2026-12-06', TIME '16:00:00'),
    (3, 2, DATE '2026-12-07', TIME '20:00:00'),

    -- Practical Magic 2
    (4, 1, DATE '2026-12-05', TIME '16:00:00'),
    (4, 2, DATE '2026-12-06', TIME '20:00:00'),
    (4, 3, DATE '2026-12-07', TIME '12:00:00'),

    -- Runner
    (5, 2, DATE '2026-12-05', TIME '16:00:00'),
    (5, 3, DATE '2026-12-06', TIME '20:00:00'),
    (5, 1, DATE '2026-12-07', TIME '12:00:00'),

    -- Interstellar
    (12, 3, DATE '2026-12-05', TIME '16:00:00'),
    (12, 1, DATE '2026-12-06', TIME '20:00:00'),
    (12, 2, DATE '2026-12-07', TIME '12:00:00'),

    -- Arrival
    (13, 1, DATE '2026-12-05', TIME '20:00:00'),
    (13, 2, DATE '2026-12-06', TIME '12:00:00'),
    (13, 3, DATE '2026-12-07', TIME '16:00:00'),

    -- The Conjuring
    (16, 2, DATE '2026-12-05', TIME '20:00:00'),
    (16, 3, DATE '2026-12-06', TIME '12:00:00'),
    (16, 1, DATE '2026-12-07', TIME '16:00:00'),

    -- Insidious
    (17, 3, DATE '2026-12-05', TIME '20:00:00'),
    (17, 1, DATE '2026-12-06', TIME '12:00:00'),
    (17, 2, DATE '2026-12-07', TIME '16:00:00'),

    -- The Notebook
    (19, 1, DATE '2026-12-08', TIME '12:00:00'),
    (19, 2, DATE '2026-12-09', TIME '16:00:00'),
    (19, 3, DATE '2026-12-10', TIME '20:00:00'),

    -- La La Land
    (20, 2, DATE '2026-12-08', TIME '12:00:00'),
    (20, 3, DATE '2026-12-09', TIME '16:00:00'),
    (20, 1, DATE '2026-12-10', TIME '20:00:00'),

    -- Mean Girls
    (22, 3, DATE '2026-12-08', TIME '12:00:00'),
    (22, 1, DATE '2026-12-09', TIME '16:00:00'),
    (22, 2, DATE '2026-12-10', TIME '20:00:00'),

    -- Superbad
    (23, 1, DATE '2026-12-08', TIME '16:00:00'),
    (23, 2, DATE '2026-12-09', TIME '20:00:00'),
    (23, 3, DATE '2026-12-10', TIME '12:00:00'),

    -- Coco
    (25, 2, DATE '2026-12-08', TIME '16:00:00'),
    (25, 3, DATE '2026-12-09', TIME '20:00:00'),
    (25, 1, DATE '2026-12-10', TIME '12:00:00'),

    -- Gone Girl
    (26, 3, DATE '2026-12-08', TIME '16:00:00'),
    (26, 1, DATE '2026-12-09', TIME '20:00:00'),
    (26, 2, DATE '2026-12-10', TIME '12:00:00'),

    -- The Imitation Game
    (28, 1, DATE '2026-12-08', TIME '20:00:00'),
    (28, 2, DATE '2026-12-09', TIME '12:00:00'),
    (28, 3, DATE '2026-12-10', TIME '16:00:00'),

    -- The Godfather
    (29, 2, DATE '2026-12-08', TIME '20:00:00'),
    (29, 3, DATE '2026-12-09', TIME '12:00:00'),
    (29, 1, DATE '2026-12-10', TIME '16:00:00'),

    -- Paddington 2
    (31, 3, DATE '2026-12-08', TIME '20:00:00'),
    (31, 1, DATE '2026-12-09', TIME '12:00:00'),
    (31, 2, DATE '2026-12-10', TIME '16:00:00'),

    -- The Greatest Showman
    (33, 1, DATE '2026-12-11', TIME '12:00:00'),
    (33, 2, DATE '2026-12-12', TIME '16:00:00'),
    (33, 3, DATE '2026-12-13', TIME '20:00:00'),

    -- Knives Out
    (34, 2, DATE '2026-12-11', TIME '12:00:00'),
    (34, 3, DATE '2026-12-12', TIME '16:00:00'),
    (34, 1, DATE '2026-12-13', TIME '20:00:00')

) AS v(movie_id, showroom_id, show_date, show_time)
WHERE NOT EXISTS (
    SELECT 1
    FROM showtime s
    WHERE s.showroom_id = v.showroom_id
      AND s.show_date = v.show_date
      AND s.show_time = v.show_time
);